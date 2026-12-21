# Gold Price Dashboard — U.S. vs. India

Compares the cost of gold in the U.S. (with state/city sales tax) and India (with 3% GST), in English and Telugu, with an interactive trend graph and a jewellery bill calculator.

**Live site:** https://yaswanth8.github.io/gold-dashbaord/

## How the daily update works

`.github/workflows/update-prices.yml` runs every day at 12:30 UTC (6:00 PM IST, after IBJA's closing rate):

1. `scripts/update-prices.mjs` fetches U.S. spot gold ([gold-api.com](https://gold-api.com)), USD→INR ([open.er-api.com](https://open.er-api.com), Frankfurter as backup) and India's IBJA 22K rate, then appends today's entry to `data/prices.json`.
2. The workflow commits the data file and redeploys GitHub Pages.

It also redeploys on every push to `main`, and can be run by hand from the **Actions** tab.

### India price

The India 22K price is the **IBJA 916 rate** from [ibjarates.com](https://ibjarates.com), published by the India Bullion and Jewellers Association. It is India's official daily benchmark, pre-GST and before making charges. IBJA publishes on weekdays only, so on weekends and holidays the site shows the last published rate and its date. Jeweller board rates are usually 1–2% above IBJA.

If IBJA can't be read (site down or layout changed), the updater falls back to an estimate: spot × USD→INR × `indiaPremium` (recalibrated from every real rate). The site marks that "est.".

To record a specific jeweller's rate instead, run the workflow by hand (**Actions → Update prices and deploy → Run workflow**) and enter the 22K rate in ₹ per 10 g, pre-GST.

## Files

- `index.html`: page markup. Text comes from the English/Telugu tables in `assets/app.js` (`data-i18n` attributes).
- `assets/app.js`: prices, graph and calculator.
- `assets/app.css`: generated from `src/app.css` and `tailwind.config.js`. After changing styles or class names, rebuild it:

  ```sh
  npx tailwindcss@3 -i src/app.css -o assets/app.css --minify
  ```

- `assets/chart.umd.min.js`: [Chart.js](https://www.chartjs.org) 4.6.3.

## Local preview

```sh
python3 -m http.server 8000   # then open http://localhost:8000
```
