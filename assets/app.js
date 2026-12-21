const I18N = {
  en: {
    appTitle: 'Gold Price: U.S. vs. India',
    btnUpdate: 'Use my rates',
    btnCopy: 'Copy',
    lblCurrency: 'Currency',
    btnBoth: 'Both',
    lblKarat: 'Karat',
    lblWeight: 'Weight',
    lblUsState: 'U.S. State Tax',
    lblIlArea: 'IL Area:',
    lblCustomTax: 'Tax %:',
    lblIndiaGstToggle: 'Include India 3% GST (added at checkout)',
    lblUsPrefix: 'U.S.',
    lblInPrefix: 'India',
    lowerCost: 'Lower Cost',
    lblUsSpot: 'Spot:',
    lblUsTaxShort: 'Tax',
    lblInBase: 'Pre-GST:',
    lblInGstShort: 'GST',
    preGst: 'Pre-GST',
    lblTrendsTitle: 'Price Trend Graph',
    lblLegendSpot: 'U.S. before tax',
    lblCalcTitle: 'Final Bill Calculator (with Making & Checkout Tax/GST)',
    lblCalcGrams: 'Grams',
    lblCalcUsMake: 'U.S. Making',
    lblCalcInMake: 'India Making',
    lblCalcGstMode: 'India GST Type',
    lblUsBillTitle: 'U.S. Bill',
    lblUsBillGold: 'Gold Value',
    lblUsBillMake: 'Making',
    lblUsBillTax: 'Sales Tax',
    lblUsBillTotal: 'Final U.S. Total',
    lblInBillTitle: 'India Bill',
    lblInBillGold: 'Gold Value',
    lblInBillMake: 'Making',
    lblInBillTotal: 'Final India Total',
    gstCompLabel: 'Checkout GST (3% Total)',
    gstSplitLabel: 'Checkout GST (3% Gold + 5% Making)',
    footerNote: 'Auto-updated daily from public spot-gold and FX data. Latest: {date} (1 USD = ₹{fx}). India rate {src}. Use "Use my rates" to enter your jeweller\'s price.',
    srcEstimate: 'estimated from spot + local premium',
    srcManual: 'from a quoted jeweller rate',
    srcIbja: 'is the IBJA 22K (916) benchmark of {d}; jeweller board rates often run 1–2% higher',
    customActive: ' Showing your custom rates.',
    estShort: 'est.',
    statHigh: 'High', statLow: 'Low', statChange: 'Change',
    modalTitle: 'Use my own rates',
    lblModalFx: 'USD to INR (₹ per $1)',
    lblModalUsOz: 'U.S. 24K Spot Gold ($ / Troy Oz)',
    lblModalIn10g: 'India 22K Gold (₹ / 10 Grams, Pre-GST)',
    modalNote: 'The site already updates itself every day. Rates you type here show only on this device, until the next daily update.',
    metricGold: 'Gold price', metricFx: 'USD / INR',
    lblRange: 'Time range', range1m: '1 month', range3m: '3 months', range6m: '6 months', range1y: '1 year',
    chartHint: 'Slide your finger across the graph to see the price on each date. Lower line = cheaper place to buy.',
    backToToday: 'Back to today',
    gstOptComposite: '3% on total (ready-made)', gstOptSplit: '3% gold + 5% making',
    loadFailed: 'Could not load prices. Please refresh the page.',
    toastCopyFailed: 'Could not copy.',
    btnReset: 'Reset to Latest',
    btnCancel: 'Cancel',
    btnSave: 'Save',
    toastCopied: 'Summary copied!',
    toastSaved: 'Rates updated!',
    toastReset: 'Restored the latest published rates.'
  },
  te: {
    appTitle: 'బంగారం ధర: అమెరికా vs. భారత్',
    btnUpdate: 'నా ధరలు వాడు',
    btnCopy: 'కాపీ',
    lblCurrency: 'కరెన్సీ',
    btnBoth: 'రెండూ',
    lblKarat: 'క్యారెట్',
    lblWeight: 'బరువు',
    lblUsState: 'U.S. రాష్ట్రం టాక్స్',
    lblIlArea: 'IL ప్రాంతం:',
    lblCustomTax: 'టాక్స్ %:',
    lblIndiaGstToggle: 'భారత్ 3% GST (చెకౌట్ వద్ద) చేర్చండి',
    lblUsPrefix: 'అమెరికా',
    lblInPrefix: 'భారత్',
    lowerCost: 'తక్కువ ధర',
    lblUsSpot: 'స్పాట్:',
    lblUsTaxShort: 'టాక్స్',
    lblInBase: 'GST ముందు:',
    lblInGstShort: 'GST',
    preGst: 'GST ముందు',
    lblTrendsTitle: 'ధరల ట్రెండ్ గ్రాఫ్',
    lblLegendSpot: 'U.S. పన్నుకు ముందు',
    lblCalcTitle: 'తుది బిల్లు కాలిక్యులేటర్ (తయారీ + టాక్స్ / GST)',
    lblCalcGrams: 'గ్రాములు',
    lblCalcUsMake: 'US తయారీ',
    lblCalcInMake: 'భారత్ తయారీ',
    lblCalcGstMode: 'భారత్ GST రకం',
    lblUsBillTitle: 'అమెరికా బిల్లు',
    lblUsBillGold: 'బంగారం విలువ',
    lblUsBillMake: 'తయారీ ఛార్జీ',
    lblUsBillTax: 'సేల్స్ టాక్స్',
    lblUsBillTotal: 'అమెరికా మొత్తం',
    lblInBillTitle: 'భారత్ బిల్లు',
    lblInBillGold: 'బంగారం విలువ',
    lblInBillMake: 'తయారీ ఛార్జీ',
    lblInBillTotal: 'భారత్ మొత్తం',
    gstCompLabel: 'చెకౌట్ GST (మొత్తం 3%)',
    gstSplitLabel: 'చెకౌట్ GST (బంగారం 3% + తయారీ 5%)',
    footerNote: 'ప్రతిరోజూ ఆటోమేటిక్‌గా అప్‌డేట్ అవుతుంది. తాజా: {date} (1 USD = ₹{fx}). భారత్ ధర {src}. మీ జ్యువెలర్ ధర కోసం "నా ధరలు వాడు" నొక్కండి.',
    srcEstimate: 'స్పాట్ ఆధారిత అంచనా',
    srcManual: 'జ్యువెలర్ ధర ఆధారంగా',
    srcIbja: '{d} నాటి IBJA 22K (916) బెంచ్‌మార్క్; జ్యువెలర్ ధరలు సాధారణంగా 1–2% ఎక్కువ',
    customActive: ' మీ కస్టమ్ ధరలు చూపిస్తోంది.',
    estShort: 'అంచనా',
    statHigh: 'గరిష్టం', statLow: 'కనిష్టం', statChange: 'మార్పు',
    modalTitle: 'నా సొంత ధరలు వాడండి',
    lblModalFx: 'డాలర్ నుండి రూపాయి ($1 కు ₹)',
    lblModalUsOz: 'అమెరికా 24K స్పాట్ ($ / ఔన్స్)',
    lblModalIn10g: 'భారత్ 22K ధర (10 గ్రాములకు ₹, GST ముందు)',
    modalNote: 'సైట్ ప్రతిరోజూ తానే అప్‌డేట్ అవుతుంది. ఇక్కడ టైప్ చేసిన ధరలు ఈ ఫోన్‌లో మాత్రమే, తదుపరి రోజువారీ అప్‌డేట్ వరకు కనిపిస్తాయి.',
    metricGold: 'బంగారం ధర', metricFx: 'డాలర్ / రూపాయి',
    lblRange: 'కాల వ్యవధి', range1m: '1 నెల', range3m: '3 నెలలు', range6m: '6 నెలలు', range1y: '1 సంవత్సరం',
    chartHint: 'ఒక్కో తేదీ ధర చూడటానికి గ్రాఫ్‌పై వేలు జరపండి. కిందున్న గీత = తక్కువ ధర.',
    backToToday: 'ఈరోజుకి',
    gstOptComposite: 'మొత్తంపై 3% (రెడీమేడ్)', gstOptSplit: 'బంగారం 3% + తయారీ 5%',
    loadFailed: 'ధరలు లోడ్ కాలేదు. పేజీని రిఫ్రెష్ చేయండి.',
    toastCopyFailed: 'కాపీ కాలేదు.',
    btnReset: 'తాజా ధరలకు రీసెట్',
    btnCancel: 'రద్దు',
    btnSave: 'సేవ్',
    toastCopied: 'సారాంశం కాపీ అయింది!',
    toastSaved: 'కొత్త ధరలు అప్‌డేట్ అయ్యాయి!',
    toastReset: 'తాజా ధరలకు రీసెట్ అయింది.'
  }
};

// Published data: data/prices.json, updated daily by GitHub Actions.
let DATA = null;
let BASELINE = null;
const STORAGE_KEY = 'gold_dashboard_custom_rates_v2';
const LANG_KEY = 'gold_dashboard_lang_v1';
const TROY_OZ_G = 31.1034768;

const US_STATES = {
  IL: { name: 'Illinois', short: 'Illinois', rate: 10.25 },
  NJ: { name: 'New Jersey', short: 'New Jersey', rate: 6.625 },
  TX: { name: 'Texas', short: 'Texas', rate: 8.20 },
  CA: { name: 'California', short: 'California', rate: 9.03 },
  NY: { name: 'New York (NYC)', short: 'NYC', rate: 8.875 },
  GA: { name: 'Georgia', short: 'Georgia', rate: 7.56 },
  WA: { name: 'Washington', short: 'Washington', rate: 9.57 },
  FL: { name: 'Florida', short: 'Florida', rate: 6.98 },
  MA: { name: 'Massachusetts', short: 'Massachusetts', rate: 6.25 },
  DE: { name: 'Delaware', short: 'Delaware', rate: 0.00 },
  OR: { name: 'Oregon', short: 'Oregon', rate: 0.00 },
  NH: { name: 'New Hampshire', short: 'New Hampshire', rate: 0.00 },
  MT: { name: 'Montana', short: 'Montana', rate: 0.00 },
  CUSTOM: { name: 'Custom U.S.', short: 'Custom U.S.', rate: 8.25 }
};

const IL_AREAS = {
  arlington_heights: { name: 'Arlington Heights, IL', short: 'Arlington Heights', rate: 10.25 },
  schaumburg:        { name: 'Schaumburg, IL',        short: 'Schaumburg',        rate: 10.25 },
  chicago:           { name: 'Chicago / Devon Ave, IL', short: 'Chicago',         rate: 10.50 },
  naperville:        { name: 'Naperville, IL',        short: 'Naperville',        rate: 8.00 },
  aurora:            { name: 'Aurora, IL',            short: 'Aurora',            rate: 8.50 },
  il_avg:            { name: 'Illinois Avg',          short: 'Illinois Avg',      rate: 8.98 },
  il_bullion:        { name: 'IL Bullion (Exempt)',   short: 'IL Bullion',        rate: 0.00 }
};

const KARAT_PURITY = { '24K': 1.0, '22K': 22 / 24, '18K': 18 / 24 };
const KARAT_FACTOR_FROM_22K = { '22K': 1.0, '24K': 24 / 22, '18K': 18 / 22 };

const state = {
  lang: 'te',
  fx: 0,
  usSpotOz: 0,
  in22k10g: 0,
  isCustomRates: false,
  dateLabel: '',
  karat: '22K',
  currencyMode: 'INR',
  weightGrams: 10,
  usStateKey: 'IL',
  ilAreaKey: 'arlington_heights',
  customTax: 8.25,
  includeIndiaGst: true,
  chartMetric: 'gold',
  chartRange: '6m',
  hiddenLines: new Set(['usSpot']),
  calcGrams: 20,
  calcUsMakingPct: 10,
  calcInMakingPct: 12,
  indiaGstMode: 'composite',
  customDate: null
};

let trendChart = null;
let chartModel = null;
let chartSelected = 0; // index of the day shown in the readout
let toastTimer = null;

function t(key) { return (I18N[state.lang] && I18N[state.lang][key]) || I18N.en[key] || key; }
function getUsSpotUsdPerG(k) { return (state.usSpotOz / TROY_OZ_G) * KARAT_PURITY[k]; }
function getIndiaInrPerG(k) { return (state.in22k10g / 10) * KARAT_FACTOR_FROM_22K[k]; }

function getUsLocationInfo() {
  if (state.usStateKey === 'IL') return IL_AREAS[state.ilAreaKey];
  if (state.usStateKey === 'CUSTOM') {
    const parsed = parseFloat(state.customTax);
    const rate = Number.isFinite(parsed) && parsed >= 0 ? parsed : 0;
    return { name: `Custom (${fmtRate(rate)})`, short: 'Custom U.S.', rate };
  }
  return US_STATES[state.usStateKey];
}

function fmtRate(pct) { return `${+pct.toFixed(3)}%`; } // 10.25%, 6.625%
function setPill(btn, on) {
  btn.classList.toggle('pill-active', on);
  btn.classList.toggle('pill-inactive', !on);
  btn.setAttribute('aria-pressed', on);
}
function fmtInr(v) { return Number.isFinite(v) ? '₹' + Math.round(v).toLocaleString('en-IN') : '₹0'; }
function fmtUsd(v) { return Number.isFinite(v) ? '$' + v.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : '$0.00'; }
function fmtMoney(inrVal, fx = state.fx) {
  const usdVal = inrVal / fx;
  if (state.currencyMode === 'INR') return fmtInr(inrVal);
  if (state.currencyMode === 'USD') return fmtUsd(usdVal);
  return `${fmtInr(inrVal)} (${fmtUsd(usdVal)})`;
}
function fmtPrimarySecondary(inrVal, fx = state.fx) {
  const usdVal = inrVal / fx;
  if (state.currencyMode === 'INR') return { primary: fmtInr(inrVal), secondary: `≈ ${fmtUsd(usdVal)}` };
  if (state.currencyMode === 'USD') return { primary: fmtUsd(usdVal), secondary: `≈ ${fmtInr(inrVal)}` };
  return { primary: fmtInr(inrVal), secondary: `${fmtUsd(usdVal)} USD` };
}
function getWeightLabel(g) {
  if (state.lang === 'te') {
    if (g === 1) return '1 గ్రాము';
    if (g === 8) return '8 గ్రాములు';
    if (Math.abs(g - 11.6638) < 0.01) return '1 తులం';
    return `${g} గ్రాములు`;
  }
  if (g === 1) return '1 Gram';
  if (g === 8) return '8 Grams';
  if (Math.abs(g - 11.6638) < 0.01) return '1 Tola';
  return `${g} Grams`;
}

function showToast(msg) {
  const toast = document.getElementById('toast');
  document.getElementById('toastMessage').textContent = msg;
  toast.classList.remove('toast-hidden');
  toast.classList.add('toast-enter');
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove('toast-enter');
    toast.classList.add('toast-hidden');
  }, 2600);
}

function applyStaticTranslations() {
  document.documentElement.lang = state.lang === 'te' ? 'te' : 'en';
  document.querySelectorAll('[data-i18n]').forEach(node => { node.textContent = t(node.dataset.i18n); });
  document.querySelectorAll('[data-i18n-label]').forEach(node => node.setAttribute('aria-label', t(node.dataset.i18nLabel)));
  const weightNames = state.lang === 'te'
    ? { '10': '10 గ్రాములు', '1': '1 గ్రాము', '8': '8 గ్రాములు (1 సావరిన్)', '11.6638': '1 తులం (11.66 గ్రా)', '100': '100 గ్రాములు' }
    : { '10': '10 Grams', '1': '1 Gram', '8': '8 Grams (1 Sovereign)', '11.6638': '11.66g (1 Tola)', '100': '100 Grams' };
  document.querySelectorAll('#weightSelect option').forEach(o => { if (weightNames[o.value]) o.textContent = weightNames[o.value]; });
  document.querySelectorAll('.lang-btn').forEach(btn => {
    const active = btn.dataset.lang === state.lang;
    btn.classList.toggle('lang-active', active);
    btn.classList.toggle('lang-inactive', !active);
  });
}

// ---- Dates & history -------------------------------------------------
function isoToDate(iso) { return new Date(iso + 'T00:00:00Z'); }
function addDaysIso(iso, n) { const d = isoToDate(iso); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); }
function todayIso() { return new Date().toLocaleDateString('en-CA'); }
function dateLocale() { return state.lang === 'te' ? 'te-IN' : 'en-US'; }
function fmtShortDate(iso) { return isoToDate(iso).toLocaleDateString(dateLocale(), { timeZone: 'UTC', month: 'short', day: 'numeric' }); }
function fmtMonth(iso) { return isoToDate(iso).toLocaleDateString(dateLocale(), { timeZone: 'UTC', month: 'short' }); }
// Weekday and date; the year only when it isn't the current data's year.
function fmtFullDate(iso) {
  const sameYear = iso.slice(0, 4) === BASELINE.date.slice(0, 4);
  return isoToDate(iso).toLocaleDateString(dateLocale(), { timeZone: 'UTC', weekday: 'short', month: 'short', day: 'numeric', ...(sameYear ? {} : { year: 'numeric' }) });
}
function fmtLongDate(iso) { return isoToDate(iso).toLocaleDateString('en-US', { timeZone: 'UTC', month: 'short', day: 'numeric', year: 'numeric' }); }

function applyBaseline() {
  const L = DATA.latest;
  BASELINE = { fx: L.fx, usSpotOz: L.usSpotOz, in22k10g: L.in22k10g, date: L.date, dateLabel: fmtLongDate(L.date), indiaSource: L.indiaSource || 'estimate', indiaRateDate: L.indiaRateDate || L.date };
}

// All history rows, with the rates currently on screen as the newest point.
function getHistoryRows() {
  const rows = (DATA.history || []).map(r => ({ ...r }));
  const cur = { date: state.isCustomRates ? (state.customDate || todayIso()) : BASELINE.date, usSpotOz: state.usSpotOz, fx: state.fx, in22k10g: state.in22k10g };
  const i = rows.findIndex(r => r.date === cur.date);
  if (i >= 0) rows[i] = cur; else rows.push(cur);
  rows.sort((x, y) => x.date.localeCompare(y.date));
  return rows;
}

function renderAll() {
  applyStaticTranslations();

  const usLoc = getUsLocationInfo();
  const inGstRate = state.includeIndiaGst ? 3 : 0;
  const w = state.weightGrams;

  document.getElementById('headerRateBadge').textContent = `${state.dateLabel} • 1 USD = ₹${state.fx.toFixed(2)}`;

  const usBaseInr = getUsSpotUsdPerG(state.karat) * w * state.fx;
  const usTaxInr = usBaseInr * (usLoc.rate / 100);
  const usTotalInr = usBaseInr + usTaxInr;

  const inBaseInr = getIndiaInrPerG(state.karat) * w;
  const inGstInr = inBaseInr * (inGstRate / 100);
  const inTotalInr = inBaseInr + inGstInr;

  // U.S. Card
  document.getElementById('usCardCityName').textContent = usLoc.name;
  document.getElementById('usCardMeta').textContent = `${state.karat} • ${getWeightLabel(w)} • ${fmtRate(usLoc.rate)} ${state.lang === 'te' ? 'టాక్స్' : 'Tax'}`;
  const usD = fmtPrimarySecondary(usTotalInr);
  document.getElementById('usPrimaryPrice').textContent = usD.primary;
  document.getElementById('usSecondaryPrice').textContent = usD.secondary;
  document.getElementById('usBasePrice').textContent = fmtMoney(usBaseInr);
  document.getElementById('usTaxPctLabel').textContent = fmtRate(usLoc.rate);
  document.getElementById('usTaxAmount').textContent = fmtMoney(usTaxInr);
  document.getElementById('usPerGram').textContent = fmtMoney(usTotalInr / w) + '/g';

  // India Card
  const inEst = !state.isCustomRates && BASELINE.indiaSource === 'estimate' ? ` • ${t('estShort')}` : '';
  document.getElementById('inCardMeta').textContent = `${state.karat} • ${getWeightLabel(w)} • ${inGstRate > 0 ? (state.lang === 'te' ? '3% GST తో' : 'Incl. 3% GST') : t('preGst')}${inEst}`;
  const inD = fmtPrimarySecondary(inTotalInr);
  document.getElementById('inPrimaryPrice').textContent = inD.primary;
  document.getElementById('inSecondaryPrice').textContent = inD.secondary;
  document.getElementById('inBasePrice').textContent = fmtMoney(inBaseInr);
  document.getElementById('inGstPctLabel').textContent = `${inGstRate}%`;
  document.getElementById('inGstAmount').textContent = fmtMoney(inGstInr);
  document.getElementById('inPerGram').textContent = fmtMoney(inTotalInr / w) + '/g';

  // Verdict Strip
  const diffInr = inTotalInr - usTotalInr;
  const absDiffInr = Math.abs(diffInr);
  const pctDiff = inTotalInr > 0 ? (absDiffInr / inTotalInr) * 100 : 0;
  const banner = document.getElementById('verdictBanner');
  const headline = document.getElementById('verdictHeadline');
  const badge = document.getElementById('verdictSavingsBadge');

  if (diffInr >= 0) {
    document.getElementById('usWinnerTag').classList.remove('hidden');
    document.getElementById('inWinnerTag').classList.add('hidden');
    banner.className = 'rounded-xl px-4 py-3 border bg-emerald-50 border-emerald-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2';
    headline.textContent = state.lang === 'te'
      ? `భారత్ కంటే ${usLoc.short} లో ${pctDiff.toFixed(1)}% తక్కువ (తయారీ ఛార్జీలకు ముందు)`
      : `${usLoc.short} is ${pctDiff.toFixed(1)}% cheaper than India (before making charges)`;
  } else {
    document.getElementById('usWinnerTag').classList.add('hidden');
    document.getElementById('inWinnerTag').classList.remove('hidden');
    banner.className = 'rounded-xl px-4 py-3 border bg-amber-50 border-amber-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2';
    headline.textContent = state.lang === 'te'
      ? `${usLoc.short} కంటే భారత్‌లో ${pctDiff.toFixed(1)}% తక్కువ`
      : `India is ${pctDiff.toFixed(1)}% cheaper than ${usLoc.short}`;
  }
  badge.textContent = `${state.lang === 'te' ? 'ఆదా' : 'Save'}: ${fmtInr(absDiffInr)} (${fmtUsd(absDiffInr / state.fx)})`;

  document.getElementById('footerNote').textContent = t('footerNote')
    .replace('{date}', BASELINE.dateLabel)
    .replace('{fx}', BASELINE.fx.toFixed(2))
    .replace('{src}', BASELINE.indiaSource === 'manual' ? t('srcManual')
      : BASELINE.indiaSource === 'ibja' ? t('srcIbja').replace('{d}', fmtLongDate(BASELINE.indiaRateDate))
      : t('srcEstimate'))
    + (state.isCustomRates ? t('customActive') : '');

  renderChart();
  renderCalculator();
}

// Compact axis labels: Indian lakh style for rupees (₹1.20L), plain dollars.
function fmtAxisInr(v) { return v >= 100000 ? `₹${(v / 100000).toFixed(2)}L` : '₹' + Math.round(v).toLocaleString('en-IN'); }
function fmtAxisUsd(v) { return '$' + Math.round(v).toLocaleString('en-US'); }

// ---- Trend graph -----------------------------------------------------
const RANGE_DAYS = { '1m': 31, '3m': 92, '6m': 184, '1y': 366 };
const COLORS = { india: '#D97706', us: '#4F46E5', usSpot: '#059669', fx: '#0F766E' };
const CHART_FONT = 'Inter, "Noto Sans Telugu", sans-serif';

// History rows inside the chosen range. Also keeps the last reading just before
// the range starts, so "6 months" really begins about 6 months ago.
function rowsInRange(rows, range) {
  const from = addDaysIso(rows[rows.length - 1].date, -RANGE_DAYS[range]);
  let start = rows.findIndex(r => r.date >= from);
  if (start > 0 && rows[start - 1].date >= addDaysIso(from, -15)) start--;
  return rows.slice(start);
}

// What the graph draws: { dates, fx, series: [{ key, name, color, values, dash }], fmt, fmtAxis }
function buildChartModel() {
  const all = getHistoryRows().filter(r => Number.isFinite(r.fx));
  if (state.chartMetric === 'fx') {
    const rows = rowsInRange(all, state.chartRange);
    const fmt = v => `₹${v.toFixed(2)}`;
    return {
      dates: rows.map(r => r.date), fx: rows.map(r => r.fx), fmt, fmtAxis: v => `₹${+v.toFixed(1)}`,
      series: [{ key: 'fx', name: '1 USD', color: COLORS.fx, values: rows.map(r => r.fx) }]
    };
  }
  const rows = rowsInRange(all.filter(r => Number.isFinite(r.usSpotOz) && Number.isFinite(r.in22k10g)), state.chartRange);
  const usLoc = getUsLocationInfo();
  const inUsd = state.currencyMode === 'USD';
  const grams22k = KARAT_FACTOR_FROM_22K[state.karat] * state.weightGrams;
  const us = (r, taxPct) => {
    const usd = (r.usSpotOz / TROY_OZ_G) * KARAT_PURITY['22K'] * grams22k * (1 + taxPct / 100);
    return inUsd ? usd : usd * r.fx;
  };
  const india = r => {
    const inr = (r.in22k10g / 10) * grams22k * (state.includeIndiaGst ? 1.03 : 1);
    return inUsd ? inr / r.fx : inr;
  };
  return {
    dates: rows.map(r => r.date), fx: rows.map(r => r.fx),
    fmt: inUsd ? fmtUsd : fmtInr, fmtAxis: inUsd ? fmtAxisUsd : fmtAxisInr,
    series: [
      { key: 'india', name: t('lblInPrefix'), note: state.includeIndiaGst ? '3% GST' : t('preGst'), color: COLORS.india, values: rows.map(india) },
      { key: 'us', name: usLoc.short, note: `${fmtRate(usLoc.rate)} ${t('lblUsTaxShort')}`, color: COLORS.us, values: rows.map(r => us(r, usLoc.rate)) },
      { key: 'usSpot', name: t('lblLegendSpot'), color: COLORS.usSpot, dash: [5, 5], values: rows.map(r => us(r, 0)) }
    ]
  };
}

const isLineShown = key => !state.hiddenLines.has(key);

// Vertical guide and enlarged dots on the selected day.
const selectionPlugin = {
  id: 'selection',
  afterDatasetsDraw(chart) {
    const i = chartSelected;
    const { ctx, chartArea } = chart;
    const pts = chart.data.datasets.map((d, n) => ({ color: d.borderColor, pt: chart.isDatasetVisible(n) && chart.getDatasetMeta(n).data[i] })).filter(p => p.pt);
    if (!pts.length) return;
    ctx.save();
    ctx.strokeStyle = '#78716C';
    ctx.lineWidth = 1.5;
    ctx.setLineDash([4, 4]);
    ctx.beginPath(); ctx.moveTo(pts[0].pt.x, chartArea.top); ctx.lineTo(pts[0].pt.x, chartArea.bottom); ctx.stroke();
    ctx.setLineDash([]);
    pts.forEach(({ color, pt }) => {
      ctx.beginPath(); ctx.arc(pt.x, pt.y, 7, 0, Math.PI * 2);
      ctx.fillStyle = color; ctx.fill();
      ctx.lineWidth = 2.5; ctx.strokeStyle = '#FFFFFF'; ctx.stroke();
    });
    ctx.restore();
  }
};

// Each main line's latest value at its right end. Phones skip it: the readout above the graph
// already shows the values, and the graph needs the width for sliding.
const END_LABEL_MIN_WIDTH = 480;
const endLabelPlugin = {
  id: 'endLabels',
  afterDatasetsDraw(chart) {
    if (chart.width < END_LABEL_MIN_WIDTH) return;
    const { ctx } = chart;
    const labels = [];
    chartModel.series.forEach((s, n) => {
      if (s.key === 'usSpot' || !chart.isDatasetVisible(n)) return;
      const pt = chart.getDatasetMeta(n).data[s.values.length - 1];
      labels.push({ x: pt.x + 12, y: pt.y, text: chartModel.fmt(s.values[s.values.length - 1]), color: s.color });
    });
    labels.sort((a, b) => a.y - b.y);
    if (labels.length === 2 && labels[1].y - labels[0].y < 34) labels[1].y = labels[0].y + 34;
    ctx.save();
    ctx.textBaseline = 'middle';
    ctx.font = `800 14px ${CHART_FONT}`;
    labels.forEach(l => {
      ctx.fillStyle = l.color;
      ctx.fillRect(l.x, l.y - 13, 16, 3);
      ctx.fillStyle = '#1C1917';
      ctx.fillText(l.text, l.x, l.y + 2);
    });
    ctx.restore();
  }
};

// Month starts for long ranges, weeks for the 1-month view.
function dateTicks(min, max) {
  const ticks = [];
  if (state.chartRange === '1m') {
    for (let v = max; v >= min; v -= 7 * 864e5) ticks.unshift({ value: v });
  } else {
    const d = new Date(min);
    d.setUTCDate(1);
    for (; d.getTime() <= max; d.setUTCMonth(d.getUTCMonth() + 1)) if (d.getTime() >= min) ticks.push({ value: d.getTime() });
  }
  return ticks;
}

function renderChart() {
  chartModel = buildChartModel();
  const { dates, series, fmtAxis } = chartModel;
  const times = dates.map(d => isoToDate(d).getTime());
  chartSelected = dates.length - 1;

  const datasets = series.map(s => ({
    data: s.values.map((y, i) => ({ x: times[i], y })),
    hidden: !isLineShown(s.key),
    clip: 10,
    borderColor: s.color,
    backgroundColor: s.color,
    borderWidth: s.dash ? 2 : 3,
    borderDash: s.dash || [],
    pointRadius: s.dash || dates.length > 45 ? 0 : 3.5,
    cubicInterpolationMode: 'monotone',
    // Shade the gap between India and the U.S.
    fill: s.key === 'us' ? { target: 0, above: 'rgba(217, 119, 6, 0.10)', below: 'rgba(79, 70, 229, 0.10)' } : false
  }));

  if (trendChart) trendChart.destroy();
  const axisFont = { size: 13, family: CHART_FONT };
  trendChart = new Chart(document.getElementById('mainTrendChart'), {
    type: 'line',
    data: { datasets },
    plugins: [selectionPlugin, endLabelPlugin],
    options: {
      responsive: true,
      maintainAspectRatio: false,
      animation: { duration: 250 },
      events: [], // pointer handling is in setupChartInput()
      layout: { padding: c => ({ right: c.chart.width >= END_LABEL_MIN_WIDTH ? 88 : 10, top: 12 }) },
      plugins: { legend: { display: false }, tooltip: { enabled: false } },
      scales: {
        y: { grid: { color: '#F3EDE2' }, border: { display: false }, ticks: { font: axisFont, color: '#57534E', maxTicksLimit: 6, callback: v => fmtAxis(v) } },
        x: {
          type: 'linear', min: times[0], max: times[times.length - 1],
          grid: { display: false },
          afterBuildTicks: axis => { axis.ticks = dateTicks(axis.min, axis.max); },
          ticks: {
            font: axisFont, color: '#57534E', maxRotation: 0, autoSkipPadding: 12,
            callback: v => { const iso = new Date(v).toISOString().slice(0, 10); return state.chartRange === '1m' ? fmtShortDate(iso) : fmtMonth(iso); }
          }
        }
      }
    }
  });

  document.querySelectorAll('[data-chart-metric]').forEach(b => setPill(b, b.dataset.chartMetric === state.chartMetric));
  document.querySelectorAll('[data-chart-range]').forEach(b => setPill(b, b.dataset.chartRange === state.chartRange));
  renderLegend();
  renderStats();
  renderReadout();
}

function selectDay(i) {
  const next = Math.max(0, Math.min(chartModel.dates.length - 1, i));
  if (next === chartSelected) return;
  chartSelected = next;
  trendChart.draw();
  renderReadout();
}

function el(tag, className, text) {
  const node = document.createElement(tag);
  node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function renderReadout() {
  const i = chartSelected;
  const { dates, fx, series, fmt } = chartModel;
  const isLatest = i === dates.length - 1;
  document.getElementById('readoutDate').textContent = fmtFullDate(dates[i]);
  document.getElementById('btnChartToday').classList.toggle('invisible', isLatest);

  document.getElementById('readoutValues').replaceChildren(...series.filter(s => isLineShown(s.key)).map(s => {
    const box = el('div', '');
    const name = el('p', 'flex items-center gap-1.5 text-sm text-stone-600');
    const key = el('span', 'inline-block w-4 h-1 rounded-full shrink-0');
    key.style.backgroundColor = s.color;
    name.append(key, s.name);
    box.append(name, el('p', 'text-lg sm:text-xl font-extrabold text-stone-900', fmt(s.values[i])));
    if (s.key !== 'fx' && state.currencyMode === 'BOTH') box.append(el('p', 'text-sm font-semibold text-stone-600', fmtUsd(s.values[i] / fx[i])));
    return box;
  }));

  const diffEl = document.getElementById('readoutDiff');
  const te = state.lang === 'te';
  if (state.chartMetric === 'fx') {
    const d = fx[fx.length - 1] - fx[i];
    diffEl.textContent = isLatest ? ''
      : te ? `అప్పటి నుండి ఈరోజుకి: ${d >= 0 ? '+' : '−'}₹${Math.abs(d).toFixed(2)}`
      : `From then to today: ${d >= 0 ? '+' : '−'}₹${Math.abs(d).toFixed(2)}`;
  } else {
    const [india, us] = series;
    const gap = india.values[i] - us.values[i];
    const cheaper = (gap >= 0 ? us : india).name;
    diffEl.textContent = te ? `${cheaper} లో ${fmt(Math.abs(gap))} తక్కువ` : `${cheaper} cheaper by ${fmt(Math.abs(gap))}`;
  }
}

function renderLegend() {
  const box = document.getElementById('chartLegend');
  box.classList.toggle('hidden', state.chartMetric === 'fx');
  if (state.chartMetric === 'fx') return;
  box.replaceChildren(...chartModel.series.map((s, n) => {
    const shown = isLineShown(s.key);
    const btn = el('button', `inline-flex items-center gap-2 px-3 py-2 text-sm font-semibold rounded-lg border transition ${shown ? 'bg-white border-stone-300 text-stone-800' : 'bg-stone-50 border-dashed border-stone-300 text-stone-500 line-through'}`);
    btn.type = 'button';
    btn.setAttribute('aria-pressed', shown);
    const key = el('span', 'inline-block w-4 h-1 rounded-full shrink-0');
    key.style.backgroundColor = shown ? s.color : '#D6D3D1';
    btn.append(key, s.note ? `${s.name} (${s.note})` : s.name);
    btn.addEventListener('click', () => {
      if (!shown) state.hiddenLines.delete(s.key);
      else if (chartModel.series.filter(x => isLineShown(x.key)).length > 1) state.hiddenLines.add(s.key); // keep at least one line
      else return;
      trendChart.setDatasetVisibility(n, !shown);
      trendChart.update();
      renderLegend();
      renderReadout();
      box.children[n].focus();
    });
    return btn;
  }));
}

// High, low and change over the range (India's price, or the exchange rate), plus the takeaway sentence.
function renderStats() {
  const te = state.lang === 'te';
  const { dates, series, fmt } = chartModel;
  const isFx = state.chartMetric === 'fx';
  const vals = series[0].values;
  const last = vals.length - 1;
  const hi = vals.indexOf(Math.max(...vals));
  const lo = vals.indexOf(Math.min(...vals));
  const change = vals[last] - vals[0];
  const pct = (change / vals[0]) * 100;
  const who = isFx ? '' : `${t('lblInPrefix')} `;

  const fill = (id, label, value, sub) => document.getElementById(id).replaceChildren(
    el('span', 'block text-sm font-semibold text-stone-600', label),
    el('span', 'block text-sm sm:text-lg font-bold text-stone-900', value),
    el('span', 'block text-sm text-stone-600', sub));
  fill('statHigh', `${who}${t('statHigh')}`, fmt(vals[hi]), fmtShortDate(dates[hi]));
  fill('statLow', `${who}${t('statLow')}`, fmt(vals[lo]), fmtShortDate(dates[lo]));
  fill('statChange', t('statChange'), `${pct > 0 ? '+' : pct < 0 ? '−' : ''}${Math.abs(pct).toFixed(1)}%`,
    te ? `${fmtShortDate(dates[0])} నుండి` : `since ${fmtShortDate(dates[0])}`);
  document.getElementById('statHigh').onclick = () => selectDay(hi);
  document.getElementById('statLow').onclick = () => selectDay(lo);

  const since = fmtShortDate(dates[0]);
  let text;
  if (isFx) {
    text = te
      ? `ఈరోజు 1 డాలర్ = ${fmt(vals[last])}. ${since} నుండి ₹${Math.abs(change).toFixed(2)} ${change < 0 ? 'తగ్గింది: రూపాయి బలపడింది' : 'పెరిగింది: రూపాయి బలహీనపడింది'}.`
      : `Today 1 USD = ${fmt(vals[last])}, ${change < 0 ? 'down' : 'up'} ₹${Math.abs(change).toFixed(2)} since ${since}. The rupee is ${change < 0 ? 'stronger' : 'weaker'}.`;
  } else {
    const gap = vals[last] - series[1].values[last];
    const cheaper = (gap >= 0 ? series[1] : series[0]).name;
    text = te
      ? `${since} నుండి భారత్ ధర ${Math.abs(pct).toFixed(1)}% ${pct < 0 ? 'తగ్గింది' : 'పెరిగింది'}. ఈరోజు ${cheaper} లో ${fmt(Math.abs(gap))} తక్కువ.`
      : `India's price is ${pct < 0 ? 'down' : 'up'} ${Math.abs(pct).toFixed(1)}% since ${since}. Today ${cheaper} is cheaper by ${fmt(Math.abs(gap))}.`;
  }
  document.getElementById('chartInsight').textContent = text;
}

// Slide a finger, move the mouse or use the arrow keys to read any day.
function setupChartInput() {
  const canvas = document.getElementById('mainTrendChart');
  const selectAt = e => {
    const x = e.clientX - canvas.getBoundingClientRect().left;
    const pts = trendChart.getDatasetMeta(0).data;
    let best = 0;
    pts.forEach((p, i) => { if (Math.abs(p.x - x) < Math.abs(pts[best].x - x)) best = i; });
    selectDay(best);
  };
  canvas.addEventListener('pointerdown', selectAt);
  canvas.addEventListener('pointermove', selectAt);
  // A mouse leaving returns to today; after a touch the chosen day stays on screen.
  canvas.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') selectDay(chartModel.dates.length - 1); });
  canvas.addEventListener('keydown', e => {
    const to = { ArrowLeft: chartSelected - 1, ArrowRight: chartSelected + 1, Home: 0, End: chartModel.dates.length - 1 }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    selectDay(to);
  });
  document.getElementById('btnChartToday').addEventListener('click', () => selectDay(chartModel.dates.length - 1));

  document.querySelectorAll('[data-chart-metric]').forEach(b => b.addEventListener('click', () => { state.chartMetric = b.dataset.chartMetric; renderChart(); }));
  document.querySelectorAll('[data-chart-range]').forEach(b => b.addEventListener('click', () => { state.chartRange = b.dataset.chartRange; renderChart(); }));
  const rows = getHistoryRows();
  document.querySelector('[data-chart-range="1y"]').classList.toggle('hidden', rows[0].date >= addDaysIso(rows[rows.length - 1].date, -200));
}

function renderCalculator() {
  const g = Math.max(0.1, parseFloat(state.calcGrams) || 1);
  const usLoc = getUsLocationInfo();
  const usGoldInr = getUsSpotUsdPerG(state.karat) * g * state.fx;
  const usMakeInr = usGoldInr * (state.calcUsMakingPct / 100);
  const usTaxInr = (usGoldInr + usMakeInr) * (usLoc.rate / 100);
  const usTotalInr = usGoldInr + usMakeInr + usTaxInr;

  const inGoldInr = getIndiaInrPerG(state.karat) * g;
  const inMakeInr = inGoldInr * (state.calcInMakingPct / 100);
  const inTaxInr = state.indiaGstMode === 'composite'
    ? (inGoldInr + inMakeInr) * 0.03
    : (inGoldInr * 0.03) + (inMakeInr * 0.05);
  const inTotalInr = inGoldInr + inMakeInr + inTaxInr;

  document.getElementById('calcInTaxLabel').textContent = state.indiaGstMode === 'composite' ? t('gstCompLabel') : t('gstSplitLabel');
  document.getElementById('calcUsMakingLabel').textContent = `${state.calcUsMakingPct}%`;
  document.getElementById('calcInMakingLabel').textContent = `${state.calcInMakingPct}%`;

  document.getElementById('calcUsCityLabel').textContent = usLoc.short;
  document.getElementById('calcUsKaratWeight').textContent = `${state.karat} • ${g}g`;
  document.getElementById('calcUsGoldVal').textContent = fmtMoney(usGoldInr);
  document.getElementById('calcUsMakePctText').textContent = `${state.calcUsMakingPct}%`;
  document.getElementById('calcUsMakeVal').textContent = fmtMoney(usMakeInr);
  document.getElementById('calcUsTaxPctText').textContent = fmtRate(usLoc.rate);
  document.getElementById('calcUsTaxVal').textContent = fmtMoney(usTaxInr);
  document.getElementById('calcUsTotal').textContent = fmtMoney(usTotalInr);

  document.getElementById('calcInKaratWeight').textContent = `${state.karat} • ${g}g`;
  document.getElementById('calcInGoldVal').textContent = fmtMoney(inGoldInr);
  document.getElementById('calcInMakePctText').textContent = `${state.calcInMakingPct}%`;
  document.getElementById('calcInMakeVal').textContent = fmtMoney(inMakeInr);
  document.getElementById('calcInTaxVal').textContent = fmtMoney(inTaxInr);
  document.getElementById('calcInTotal').textContent = fmtMoney(inTotalInr);

  const diff = inTotalInr - usTotalInr;
  if (diff >= 0) {
    document.getElementById('calcVerdictText').textContent = state.lang === 'te' ? `${g}గ్రా ${state.karat} పై ${usLoc.short} లో ఆదా:` : `Buying ${g}g ${state.karat} in ${usLoc.short} saves:`;
    document.getElementById('calcVerdictAmount').textContent = `${fmtInr(diff)} (${fmtUsd(diff / state.fx)})`;
  } else {
    document.getElementById('calcVerdictText').textContent = state.lang === 'te' ? `${g}గ్రా ${state.karat} పై భారత్‌లో ఆదా:` : `Buying ${g}g ${state.karat} in India saves:`;
    document.getElementById('calcVerdictAmount').textContent = `${fmtInr(Math.abs(diff))} (${fmtUsd(Math.abs(diff) / state.fx)})`;
  }
}

function copySummary() {
  const usLoc = getUsLocationInfo();
  const w = state.weightGrams;
  const usTotalInr = getUsSpotUsdPerG(state.karat) * w * state.fx * (1 + usLoc.rate / 100);
  const inTotalInr = getIndiaInrPerG(state.karat) * w * (state.includeIndiaGst ? 1.03 : 1.0);
  const diff = inTotalInr - usTotalInr;
  const text = state.lang === 'te'
    ? `బంగారం ధర (${state.dateLabel}) — ${state.karat} (${getWeightLabel(w)})\n• అమెరికా (${usLoc.short}, ${fmtRate(usLoc.rate)}): ${fmtInr(usTotalInr)} (${fmtUsd(usTotalInr / state.fx)})\n• భారత్ (${state.includeIndiaGst ? '3% GST తో' : 'GST ముందు'}): ${fmtInr(inTotalInr)} (${fmtUsd(inTotalInr / state.fx)})\nతేడా: ${fmtInr(Math.abs(diff))} (${fmtUsd(Math.abs(diff) / state.fx)})`
    : `Gold Price (${state.dateLabel}) — ${state.karat} (${getWeightLabel(w)})\n• U.S. (${usLoc.short}, ${fmtRate(usLoc.rate)} tax): ${fmtInr(usTotalInr)} (${fmtUsd(usTotalInr / state.fx)})\n• India (${state.includeIndiaGst ? 'incl. 3% GST' : 'pre-GST'}): ${fmtInr(inTotalInr)} (${fmtUsd(inTotalInr / state.fx)})\nDifference: ${fmtInr(Math.abs(diff))} (${fmtUsd(Math.abs(diff) / state.fx)})`;

  navigator.clipboard.writeText(text).then(() => showToast(t('toastCopied')), () => showToast(t('toastCopyFailed')));
}

async function loadPublishedData() {
  const res = await fetch('data/prices.json', { cache: 'no-cache' });
  if (!res.ok) throw new Error(`prices.json: HTTP ${res.status}`);
  DATA = await res.json();
  applyBaseline();
}

async function init() {
  try {
    const savedLang = localStorage.getItem(LANG_KEY);
    if (savedLang === 'en' || savedLang === 'te') state.lang = savedLang;
  } catch (e) { /* storage blocked: keep the default language */ }
  applyStaticTranslations();
  try {
    await loadPublishedData();
  } catch (e) {
    console.error(e);
    document.getElementById('headerRateBadge').textContent = t('loadFailed');
    document.getElementById('verdictHeadline').textContent = t('loadFailed');
    return;
  }
  state.fx = BASELINE.fx; state.usSpotOz = BASELINE.usSpotOz; state.in22k10g = BASELINE.in22k10g;
  state.dateLabel = BASELINE.dateLabel;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const p = JSON.parse(raw);
      // Custom rates only win until a newer daily update is published.
      if (p && Number.isFinite(p.fx) && Number.isFinite(p.usSpotOz) && Number.isFinite(p.in22k10g) && typeof p.savedDate === 'string' && p.savedDate >= BASELINE.date) {
        state.fx = p.fx; state.usSpotOz = p.usSpotOz; state.in22k10g = p.in22k10g;
        state.isCustomRates = true; state.customDate = p.savedDate; state.dateLabel = p.dateLabel || 'Updated';
      } else {
        localStorage.removeItem(STORAGE_KEY);
      }
    }
  } catch (e) {}

  document.querySelectorAll('.lang-btn').forEach(btn => btn.addEventListener('click', () => {
    state.lang = btn.dataset.lang;
    try { localStorage.setItem(LANG_KEY, state.lang); } catch (e) {}
    renderAll();
  }));

  document.querySelectorAll('.currency-btn').forEach(btn => btn.addEventListener('click', () => {
    state.currencyMode = btn.dataset.currency;
    document.querySelectorAll('.currency-btn').forEach(b => setPill(b, b === btn));
    renderAll();
  }));

  document.querySelectorAll('.karat-btn').forEach(btn => btn.addEventListener('click', () => {
    state.karat = btn.dataset.karat;
    document.querySelectorAll('.karat-btn').forEach(b => setPill(b, b === btn));
    renderAll();
  }));

  const fillSelect = (id, places) => document.getElementById(id).append(...Object.entries(places).map(([key, p]) => new Option(key === 'CUSTOM' ? 'Custom %' : `${p.name.replace(', IL', '')} (${fmtRate(p.rate)})`, key)));
  fillSelect('usStateSelect', US_STATES);
  fillSelect('ilCitySelect', IL_AREAS);
  document.getElementById('weightSelect').addEventListener('change', (e) => { state.weightGrams = parseFloat(e.target.value); renderAll(); });
  document.getElementById('usStateSelect').addEventListener('change', (e) => {
    state.usStateKey = e.target.value;
    document.getElementById('ilCityWrap').classList.toggle('hidden', state.usStateKey !== 'IL');
    document.getElementById('customTaxWrap').classList.toggle('hidden', state.usStateKey !== 'CUSTOM');
    renderAll();
  });
  document.getElementById('ilCitySelect').addEventListener('change', (e) => { state.ilAreaKey = e.target.value; renderAll(); });
  document.getElementById('customTaxInput').addEventListener('input', (e) => { state.customTax = e.target.value; renderAll(); });
  document.getElementById('indiaGstToggle').addEventListener('change', (e) => { state.includeIndiaGst = e.target.checked; renderAll(); });

  setupChartInput();

  document.getElementById('calcGramsInput').addEventListener('input', (e) => { state.calcGrams = parseFloat(e.target.value) || 1; renderCalculator(); });
  document.getElementById('calcUsMakingRange').addEventListener('input', (e) => { state.calcUsMakingPct = parseInt(e.target.value, 10); renderCalculator(); });
  document.getElementById('calcInMakingRange').addEventListener('input', (e) => { state.calcInMakingPct = parseInt(e.target.value, 10); renderCalculator(); });
  document.getElementById('indiaGstModeSelect').addEventListener('change', (e) => { state.indiaGstMode = e.target.value; renderCalculator(); });
  document.querySelectorAll('.preset-gram-btn').forEach(btn => btn.addEventListener('click', () => {
    const g = parseInt(btn.dataset.presetGrams, 10);
    state.calcGrams = g;
    document.getElementById('calcGramsInput').value = g;
    renderCalculator();
  }));

  document.getElementById('btnCopySummary').addEventListener('click', copySummary);
  document.getElementById('btnOpenUpdateModal').addEventListener('click', () => {
    document.getElementById('inputFxRate').value = state.fx.toFixed(2);
    document.getElementById('inputUsSpotOz').value = state.usSpotOz.toFixed(2);
    document.getElementById('inputIndia22k10g').value = Math.round(state.in22k10g);
    document.getElementById('updateModal').classList.remove('hidden');
  });
  const closeModal = () => document.getElementById('updateModal').classList.add('hidden');
  document.getElementById('btnCloseModal').addEventListener('click', closeModal);
  document.getElementById('btnCancelModal').addEventListener('click', closeModal);
  document.getElementById('updateModal').addEventListener('click', e => { if (e.target === e.currentTarget) closeModal(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

  document.getElementById('btnSaveRates').addEventListener('click', () => {
    const fx = parseFloat(document.getElementById('inputFxRate').value);
    const usOz = parseFloat(document.getElementById('inputUsSpotOz').value);
    const in10g = parseFloat(document.getElementById('inputIndia22k10g').value);
    if (!Number.isFinite(fx) || fx <= 0 || !Number.isFinite(usOz) || usOz <= 0 || !Number.isFinite(in10g) || in10g <= 0) return;
    state.fx = fx; state.usSpotOz = usOz; state.in22k10g = in10g;
    state.isCustomRates = true;
    state.customDate = todayIso();
    state.dateLabel = new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify({ fx, usSpotOz: usOz, in22k10g: in10g, dateLabel: state.dateLabel, savedDate: state.customDate })); } catch (e) {}
    closeModal(); renderAll(); showToast(t('toastSaved'));
  });

  document.getElementById('btnResetRates').addEventListener('click', () => {
    state.fx = BASELINE.fx; state.usSpotOz = BASELINE.usSpotOz; state.in22k10g = BASELINE.in22k10g;
    state.isCustomRates = false; state.customDate = null; state.dateLabel = BASELINE.dateLabel;
    try { localStorage.removeItem(STORAGE_KEY); } catch (e) {}
    closeModal(); renderAll(); showToast(t('toastReset'));
  });

  renderAll();
}

init();
