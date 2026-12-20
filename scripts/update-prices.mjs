// Daily price updater for the Gold Dashboard.
// Fetches U.S. spot gold (USD / troy oz) and USD→INR, estimates India 22K
// (₹ / 10 g, pre-GST) and appends today's entry to data/prices.json.
//
// India retail rates have no free keyless API, so the India price is derived:
//   India 24K ₹/g = spot USD/g × USD→INR × indiaPremium
//   (indiaPremium covers import duty, local premium and dealer margin)
// Set INDIA_22K_10G to a real quoted rate to record it and recalibrate the premium.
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
  const manual = Number(process.env.INDIA_22K_10G);
  if (manual > 10000) {
    in22k10g = Math.round(manual);
    indiaSource = 'manual';
    data.indiaPremium = round((in22k10g / 10) * (24 / 22) / spot24kInrPerG, 4);
    console.log(`Manual India rate recorded; premium recalibrated to ${data.indiaPremium}`);
  } else {
    const premium = Number(data.indiaPremium) || 1.1;
    in22k10g = Math.round(spot24kInrPerG * premium * (22 / 24) * 10);
    indiaSource = 'estimate';
  }

  const date = todayInIndia();
  const entry = { date, usSpotOz: round(usSpotOz, 2), fx: round(fx, 2), in22k10g };
  data.latest = { date, usSpotOz: round(usSpotOz, 2), fx: round(fx, 5), in22k10g, indiaSource };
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
