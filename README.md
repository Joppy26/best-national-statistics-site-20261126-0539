# NusaStat — Indonesia in Numbers

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/Joppy26/best-national-statistics-site-20261126-0539/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/Joppy26/best-national-statistics-site-20261126-0539/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)

An independent national statistics site for Indonesia: population, economy, prices and jobs, poverty, trade, and people and society — real published figures, every one with its source and year, 2019–2024. Built for the [make.fun best-national-statistics-site competition](https://make.fun/bounty/best-national-statistics-site-20261126-0539).

## What it shows

- **Overview** — headline indicators for the selected year, real GDP growth chart, latest releases, and a searchable indicator directory (20 indicators).
- **Population** — 281.6 million people in 2024 (BPS), median age 30.1, urban share 59.2%, and the ten largest provinces from the 2020 census.
- **Economy** — GDP Rp 22,139 trillion in 2024, growth 5.03%, GDP per capita US$ 4,958, with a rupiah/US-dollar switch and a sortable yearly table.
- **Prices & Jobs** — inflation 1.57% (Dec 2024, year-on-year) and unemployment 4.91% (Aug 2024), with tabs and a sortable labour table.
- **Poverty** — 9.03% in March 2024 (25.22 million people), urban 7.09% vs rural 11.79%, Gini 0.379.
- **Trade** — exports US$ 264.7 billion vs imports US$ 233.7 billion in 2024, a US$ 31.0 billion surplus.
- **People & Society** — life expectancy 74.15 years, HDI 75.02, mean schooling 8.85 years.
- **Sources & method** — every publisher, year, and method note behind the figures.

Every control works: a global year selector (2019–2024) updates the figures and chart highlights, tabs switch chart panels, tables sort by column, the directory filters as you type, and every chart is drawn from the data (canvas, no library).

## Run it

```sh
# Serve app/ from any static server, then open http://localhost:8080
python3 -m http.server 8080 --directory app
```

Or open `app/index.html` directly in a browser. The site is plain static files with no build step and makes no network requests: all scripts, styles, and data live under `app/`.

## Hand it in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node --experimental-strip-types main.ts
```

`main.ts` (Node 22, standard library only) copies `app/` and `screenshots/` to the output directory and writes `dossier.json` with `buildDossier` from `vendor/makefun-frontend.ts`.

## Layout

- `app/index.html` — page shell, header nav, year picker
- `app/style.css` — all styling, including the phone layout
- `app/data.js` — every figure with its source and year
- `app/charts.js` — canvas bar, line, grouped-bar, and horizontal-bar charts
- `app/views.js` — hash router and the eight section renderers
- `app/main.js` — boot: year picker, hash routing, first render
- `screenshots/` — renders of the site in desktop and phone sizes
- `vendor/makefun-frontend.ts` — the kit's dossier library, unchanged

## Sources

BPS — Statistics Indonesia; IMF World Economic Outlook; World Bank WITS / UN Comtrade; World Bank World Development Indicators; United Nations World Population Prospects 2024; Bank Indonesia. Full citations on the site's Sources page. NusaStat is an independent, unofficial showcase and is not affiliated with any of these publishers.
