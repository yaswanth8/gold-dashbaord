# Gold Price Dashboard — U.S. vs. India

Compares the cost of gold in the U.S. (with state/city sales tax) and India (with 3% GST), in English and Telugu, with a 6-month trend chart and a jewellery bill calculator.

**Live site:** https://yaswanth8.github.io/gold-dashbaord/

## How the daily update works

`.github/workflows/update-prices.yml` runs every day at 03:30 UTC (9:00 AM IST):

1. `scripts/update-prices.mjs` fetches U.S. spot gold ([gold-api.com](https://gold-api.com)) and USD→INR ([open.er-api.com](https://open.er-api.com), Frankfurter as backup), then appends today's entry to `data/prices.json`.
2. The workflow commits the data file and redeploys GitHub Pages.

It also redeploys on every push to `main`, and can be run by hand from the **Actions** tab.

### India price

There is no free, keyless API for Indian retail rates, so the India 22K price is **estimated**: spot × USD→INR × an `indiaPremium` (import duty plus local premium) stored in `data/prices.json`. The site marks it "est.".

To keep the estimate honest, run the workflow manually (**Actions → Update prices and deploy → Run workflow**) and enter a real quoted 22K rate (₹ per 10 g, pre-GST). That records the real rate and recalibrates the premium for later days.

## Local preview

```sh
python3 -m http.server 8000   # then open http://localhost:8000
```

Opening `index.html` directly from disk also works, using the data embedded in the page.
