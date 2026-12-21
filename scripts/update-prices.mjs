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
import { fileURLToPath } from 'node:url';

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

const inRange = v => v > 20000 && v < 1000000;

// The newest day IBJA could have published on. India time minus 12 hours: before noon IST the
// newest rate is still the previous day's. Weekends step back to Friday.
export function lastIbjaDay(now) {
  const d = new Date(now.getTime() + (5.5 - 12) * 36e5);
  while ([0, 6].includes(d.getUTCDay())) d.setUTCDate(d.getUTCDate() - 1);
  return d.toISOString().slice(0, 10);
}

// Reads the newest 916 rate from the IBJA home page: { date: 'YYYY-MM-DD', session: 'AM'|'PM', in22k10g }.
// The page has an undated "today" table, and a dated history table that runs a day behind it.
export function parseIbja916(html, now) {
  const rowRe = /data-label="(AM|PM)"><strong>(\d{2})\/(\d{2})\/(\d{4})<\/strong><\/td>[\s\S]*?data-label="Gold 916">\s*(\d+)/g;
  const dated = [...html.matchAll(rowRe)]
    .map(m => ({ date: `${m[4]}-${m[3]}-${m[2]}`, session: m[1], in22k10g: Number(m[5]) }))
    .filter(r => inRange(r.in22k10g))
    .sort((a, b) => a.date.localeCompare(b.date) || a.session.localeCompare(b.session));
  const newestDated = dated[dated.length - 1];

  const today = {};
  for (const m of html.matchAll(/id="lblGold916_(AM|PM)"[^>]*>\s*(\d+)/g)) {
    if (inRange(Number(m[2]))) today[m[1]] = Number(m[2]);
  }
  const session = today.PM ? 'PM' : 'AM';
  if (today[session]) {
    // On holidays the "today" table can repeat a day that is already in the history table.
    const repeated = newestDated && dated.some(r => r.date === newestDated.date && r.session === session && r.in22k10g === today[session]);
    const date = repeated ? newestDated.date : lastIbjaDay(now);
    if (!newestDated || date >= newestDated.date) return { date, session, in22k10g: today[session] };
  }
  if (!newestDated) throw new Error('IBJA: no 916 rates found (page layout changed?)');
  return newestDated;
}

async function fetchIbja916() {
  const res = await fetch('https://ibjarates.com/', { headers: { 'User-Agent': 'Mozilla/5.0 (gold-dashboard-updater)' } });
  if (!res.ok) throw new Error(`IBJA HTTP ${res.status}`);
  return parseIbja916(await res.text(), new Date());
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

  // UTC, so a run that GitHub starts late isn't dated tomorrow for U.S. readers.
  const date = new Date().toISOString().slice(0, 10);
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

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  main().catch(e => { console.error(e.message); process.exit(1); });
}
