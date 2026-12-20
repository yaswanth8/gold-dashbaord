// Daily price updater for the Gold Dashboard.
// Fetches U.S. spot gold (USD / troy oz), USD→INR and India's 22K (916) rate,
// then appends today's entry to data/prices.json.
//
// India 22K (₹ / 10 g, pre-GST) comes from, in order:
//   1. INDIA_22K_10G env var (a rate you typed in when running the workflow by hand)
//   2. IBJA's published 916 rate (ibjarates.com), India's official daily benchmark,
//      published on weekdays around noon (AM) and 5 PM (PM) IST
//   3. An estimate: spot USD/g × USD→INR × indiaPremium × 22/24, used only if
//      IBJA can't be read. Every real rate recalibrates indiaPremium.
//
// Usage: node scripts/update-prices.mjs   (Node 18+, no dependencies)

import { readFile, writeFile } from 'node:fs/promises';

const DATA_FILE = new URL('../data/prices.json', import.meta.url);
const TROY_OZ_G = 31.1034768;
const KEEP_DAYS = 400;

async function getJson(url, tries = 3) {
  let lastErr;
  for (let i = 0; i < tries; i++) {
    try {
      const res = await fetch(url, { headers: { 'User-Agent': 'gold-dashboard-updater' } });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return await res.json();
    } catch (e) {
      lastErr = e;
      await new Promise(r => setTimeout(r, 2000 * (i + 1)));
    }
  }
  throw new Error(`${url}: ${lastErr.message}`);
}

async function fetchSpotOz() {
  const d = await getJson('https://api.gold-api.com/price/XAU');
  const v = Number(d.price);
  if (!(v > 500 && v < 50000)) throw new Error(`Spot gold out of range: ${d.price}`);
  return v;
}

async function fetchFx() {
  try {
    const d = await getJson('https://open.er-api.com/v6/latest/USD');
    const v = Number(d?.rates?.INR);
    if (v > 40 && v < 250) return v;
    throw new Error(`INR out of range: ${d?.rates?.INR}`);
  } catch (e) {
    console.warn(`Primary FX failed (${e.message}); trying Frankfurter.`);
    const d = await getJson('https://api.frankfurter.app/latest?from=USD&to=INR');
    const v = Number(d?.rates?.INR);
    if (v > 40 && v < 250) return v;
    throw new Error(`INR out of range: ${d?.rates?.INR}`);
  }
}

// Returns { date: 'YYYY-MM-DD', session: 'AM'|'PM', in22k10g } for the newest IBJA 916 rate.
async function fetchIbja916() {
  const res = await fetch('https://ibjarates.com/', { headers: { 'User-Agent': 'Mozilla/5.0 (gold-dashboard-updater)' } });
  if (!res.ok) throw new Error(`IBJA HTTP ${res.status}`);
  const html = await res.text();
  const rowRe = /data-label="(AM|PM)"><strong>(\d{2})\/(\d{2})\/(\d{4})<\/strong><\/td>[\s\S]*?data-label="Gold 916">\s*(\d+)/g;
  const rows = [];
  for (const m of html.matchAll(rowRe)) {
    rows.push({ date: `${m[4]}-${m[3]}-${m[2]}`, session: m[1], in22k10g: Number(m[5]) });
  }
  if (!rows.length) throw new Error('IBJA: no 916 rows found (page layout changed?)');
  rows.sort((a, b) => a.date.localeCompare(b.date) || a.session.localeCompare(b.session));
  const latest = rows[rows.length - 1];
  if (!(latest.in22k10g > 20000 && latest.in22k10g < 1000000)) throw new Error(`IBJA 916 out of range: ${latest.in22k10g}`);
  return latest;
}

function todayInIndia() {
  return new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Kolkata' }); // YYYY-MM-DD
}

const round = (v, dp) => Math.round(v * 10 ** dp) / 10 ** dp;

async function main() {
  const data = JSON.parse(await readFile(DATA_FILE, 'utf8'));
  const [usSpotOz, fx] = await Promise.all([fetchSpotOz(), fetchFx()]);
  const spot24kInrPerG = (usSpotOz / TROY_OZ_G) * fx;

  let in22k10g;
  let indiaSource;
  let indiaRateDate = null;
  const manual = Number(process.env.INDIA_22K_10G);
  if (manual > 10000) {
    in22k10g = Math.round(manual);
    indiaSource = 'manual';
  } else {
    try {
      const ibja = await fetchIbja916();
      in22k10g = ibja.in22k10g;
      indiaSource = 'ibja';
      indiaRateDate = ibja.date;
      console.log(`IBJA 916 ${ibja.date} ${ibja.session}: ₹${ibja.in22k10g}/10g`);
    } catch (e) {
      console.warn(`IBJA unavailable (${e.message}); using the spot-based estimate.`);
      const premium = Number(data.indiaPremium) || 1.1;
      in22k10g = Math.round(spot24kInrPerG * premium * (22 / 24) * 10);
      indiaSource = 'estimate';
    }
  }
  if (indiaSource !== 'estimate') {
    data.indiaPremium = round((in22k10g / 10) * (24 / 22) / spot24kInrPerG, 4);
  }

  const date = todayInIndia();
  const entry = { date, usSpotOz: round(usSpotOz, 2), fx: round(fx, 2), in22k10g };
  data.latest = { date, usSpotOz: round(usSpotOz, 2), fx: round(fx, 5), in22k10g, indiaSource, indiaRateDate };
  data.updatedAt = new Date().toISOString();

  const history = (data.history || []).filter(h => h.date !== date);
  history.push(entry);
  history.sort((a, b) => a.date.localeCompare(b.date));
  const cutoff = new Date(Date.now() - KEEP_DAYS * 864e5).toISOString().slice(0, 10);
  data.history = history.filter(h => h.date >= cutoff);

  await writeFile(DATA_FILE, JSON.stringify(data, null, 1) + '\n');
  console.log(`${date}: spot $${entry.usSpotOz}/oz, 1 USD = ₹${entry.fx}, India 22K ₹${in22k10g}/10g (${indiaSource})`);
}

main().catch(e => { console.error(e.message); process.exit(1); });
