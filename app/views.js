// views.js — the hash router and every section of NusaStat.
// Each route renders one section into #view; charts are drawn after the HTML lands.

import {
  YEARS, LATEST_YEAR, SERIES, FACTS, PROVINCES_2020, PROVINCE_SOURCE,
  DIRECTORY, RELEASES, seriesValues, tradeBalance,
} from './data.js';
import { drawBarChart, drawLineChart, drawGroupedBars, drawHorizontalBars } from './charts.js';

export const state = { year: LATEST_YEAR, economyUnit: 'rp' };

const NAV = [
  ['/', 'Overview'],
  ['/population', 'Population'],
  ['/economy', 'Economy'],
  ['/prices-jobs', 'Prices & Jobs'],
  ['/poverty', 'Poverty'],
  ['/trade', 'Trade'],
  ['/people', 'People & Society'],
  ['/sources', 'Sources'],
];

function sourceLine(key) {
  return '<p class="source">Source: ' + SERIES[key].source + '.</p>';
}

function kpi(label, value, note, href) {
  return '<a class="kpi" href="#' + href + '"><span class="kpi-label">' + label + '</span>' +
    '<span class="kpi-value">' + value + '</span><span class="kpi-note">' + note + '</span></a>';
}

function sectionHead(title, intro) {
  return '<h1>' + title + '</h1><p class="lede">' + intro + '</p>';
}

function chartCard(id, title, caption) {
  return '<figure class="chart-card"><figcaption><strong>' + title + '</strong><span>' + caption + '</span></figcaption>' +
    '<div class="chart-wrap"><canvas id="' + id + '"></canvas></div></figure>';
}

// ---------- Overview ----------

function viewOverview() {
  const y = state.year;
  const pop = SERIES.population.values[y];
  const gdp = SERIES.gdpGrowth.values[y];
  const inf = SERIES.inflation.values[y];
  const unemp = SERIES.unemployment.values[y];
  const pov = SERIES.povertyMar.values[y];
  const gdpPc = SERIES.gdpPerCapitaUsd.values[y];
  const rows = DIRECTORY.map((d) => (
    '<tr><td>' + d.indicator + '</td><td class="num">' + d.value + '</td><td class="num">' + d.year +
    '</td><td>' + d.source + '</td><td><a href="#' + d.section + '">Open</a></td></tr>'
  )).join('');
  return sectionHead('Indonesia in numbers',
    'The latest official statistics for the world’s fourth most populous country — ' +
    '281.6 million people across 17,000 islands. Pick a year above; every figure on this page follows it.') +
    '<div class="kpi-grid">' +
    kpi('Population', pop.toFixed(1) + ' m', 'million people · BPS, ' + y, '/population') +
    kpi('Real GDP growth', (gdp > 0 ? '+' : '') + gdp.toFixed(2) + '%', 'BPS, ' + y, '/economy') +
    kpi('Inflation (Dec, y-on-y)', inf.toFixed(2) + '%', 'BPS, ' + y, '/prices-jobs') +
    kpi('Unemployment', unemp.toFixed(2) + '%', 'BPS Sakernas, Aug ' + y, '/prices-jobs') +
    kpi('Poverty rate (Mar)', pov.toFixed(2) + '%', 'BPS, ' + y, '/poverty') +
    kpi('GDP per capita', '$' + gdpPc.toLocaleString('en-US'), 'IMF, ' + y, '/economy') +
    '</div>' +
    '<div class="two-col">' +
    chartCard('chart-gdp', 'Real GDP growth, 2019–2024', 'Annual change in real GDP. 2020 is the pandemic contraction; growth has held above 5% since 2022.') +
    '<div class="card"><h2>Latest releases</h2><ul class="releases">' +
    RELEASES.map((r) => '<li><time>' + r.date + '</time><strong>' + r.title + '</strong><span>' + r.detail + '</span></li>').join('') +
    '</ul></div></div>' +
    sourceLine('gdpGrowth') +
    '<div class="card"><h2>Find an indicator</h2>' +
    '<label class="search-label">Search the indicator directory <input id="dir-search" type="search" placeholder="Try “poverty”, “exports” or “schooling”" autocomplete="off"></label>' +
    '<p class="hint" id="dir-count">' + DIRECTORY.length + ' indicators. Click a column heading to sort.</p>' +
    '<div class="table-scroll"><table class="sortable" id="dir-table"><thead><tr>' +
    '<th data-key="0">Indicator</th><th data-key="1">Latest value</th><th data-key="2">Year</th><th data-key="3">Source</th><th>Section</th>' +
    '</tr></thead><tbody>' + rows + '</tbody></table></div>' +
    '<p class="source">Directory values are the latest published figure for each indicator; years differ where the newest release differs. Full citations on the Sources page.</p></div>' +
    '<div class="card-grid">' +
    '<a class="section-card" href="#/population"><strong>Population</strong><span>281.6 million people, median age 30.1, and the ten largest provinces.</span></a>' +
    '<a class="section-card" href="#/economy"><strong>Economy</strong><span>Rp 22,139 trillion of GDP in 2024, growing 5.03%, with debt at 37.7% of GDP.</span></a>' +
    '<a class="section-card" href="#/prices-jobs"><strong>Prices &amp; Jobs</strong><span>Inflation 1.57% and unemployment 4.91% — the labour market at its strongest since 2019.</span></a>' +
    '<a class="section-card" href="#/poverty"><strong>Poverty</strong><span>9.03% of Indonesians lived below the poverty line in March 2024 — 25.22 million people.</span></a>' +
    '<a class="section-card" href="#/trade"><strong>Trade</strong><span>US$ 264.7 billion of exports against US$ 233.7 billion of imports in 2024.</span></a>' +
    '<a class="section-card" href="#/people"><strong>People &amp; Society</strong><span>Life expectancy 74.15 years, HDI 75.02, and schooling at 8.85 years on average.</span></a>' +
    '</div>';
}

// ---------- Population ----------

function viewPopulation() {
  const y = state.year;
  const pop = SERIES.population.values[y];
  const prev = y > YEARS[0] ? SERIES.population.values[y - 1] : null;
  const growth = prev ? (((pop - prev) / prev) * 100).toFixed(2) : '—';
  const density = Math.round((pop * 1000000) / 1904569);
  return sectionHead('Population',
    'Indonesia is the world’s fourth most populous country. Growth has slowed to under 1% a year, ' +
    'the median age is just over 30, and nearly six in ten Indonesians now live in towns and cities.') +
    '<div class="kpi-grid">' +
    '<div class="kpi"><span class="kpi-label">Population, ' + y + '</span><span class="kpi-value">' + pop.toFixed(1) + ' m</span><span class="kpi-note">BPS mid-year estimate</span></div>' +
    '<div class="kpi"><span class="kpi-label">Annual growth</span><span class="kpi-value">+' + growth + '%</span><span class="kpi-note">vs ' + (y - 1) + '</span></div>' +
    '<div class="kpi"><span class="kpi-label">Population density</span><span class="kpi-value">' + density + ' /km²</span><span class="kpi-note">computed from land area 1,904,569 km²</span></div>' +
    '<div class="kpi"><span class="kpi-label">Median age</span><span class="kpi-value">' + FACTS.medianAge2024.value + '</span><span class="kpi-note">UN, 2024</span></div>' +
    '<div class="kpi"><span class="kpi-label">Urban share</span><span class="kpi-value">' + FACTS.urbanShare2024.value + '</span><span class="kpi-note">UN, 2024</span></div>' +
    '<div class="kpi"><span class="kpi-label">Fertility rate</span><span class="kpi-value">' + FACTS.fertility2024.value + '</span><span class="kpi-note">births per woman, UN 2024</span></div>' +
    '</div>' +
    '<div class="two-col">' +
    chartCard('chart-pop', 'Population, 2019–2024', 'Millions of people, mid-year estimates. The selected year is highlighted in orange.') +
    '<div class="card"><h2>Where Indonesians live</h2>' +
    '<p>Java holds more than half the population on less than 7% of the land. The ten largest provinces by the 2020 census:</p>' +
    '<div class="chart-wrap tall"><canvas id="chart-provinces"></canvas></div>' +
    '<p class="source">Source: ' + PROVINCE_SOURCE + ' (millions of people).</p></div></div>' +
    sourceLine('population') +
    '<div class="card"><h2>Reading the numbers</h2><p>Indonesia passed 270 million people in the 2020 census ' +
    'and is projected to pass 300 million around 2030. The urban share has risen every year as people move ' +
    'to cities for work; Jakarta, West Java and East Java together hold about one in three Indonesians.</p></div>';
}

// ---------- Economy ----------

function viewEconomy() {
  const y = state.year;
  const rows = YEARS.map((yr) => {
    const rp = SERIES.gdpNominalRp.values[yr];
    const pc = SERIES.gdpPerCapitaUsd.values[yr];
    const g = SERIES.gdpGrowth.values[yr];
    return '<tr><td class="num">' + yr + '</td><td class="num" data-value="' + rp + '">Rp ' + rp.toLocaleString('en-US') +
      '</td><td class="num" data-value="' + pc + '">$' + pc.toLocaleString('en-US') +
      '</td><td class="num" data-value="' + g + '">' + (g > 0 ? '+' : '') + g.toFixed(2) + '%</td></tr>';
  }).join('');
  return sectionHead('Economy',
    'A US$ 1.40 trillion economy in 2024 — the largest in Southeast Asia — growing 5.03% in real terms. ' +
    'Use the switch below to read GDP in rupiah or US dollars.') +
    '<div class="kpi-grid">' +
    '<div class="kpi"><span class="kpi-label">GDP, 2024</span><span class="kpi-value">Rp 22,139 tn</span><span class="kpi-note">US$ 1,396 bn · BPS / IMF</span></div>' +
    '<div class="kpi"><span class="kpi-label">GDP per capita, 2024</span><span class="kpi-value">$4,958</span><span class="kpi-note">IMF World Economic Outlook</span></div>' +
    '<div class="kpi"><span class="kpi-label">Government debt</span><span class="kpi-value">' + FACTS.govDebt2024.value + '</span><span class="kpi-note">IMF, 2024</span></div>' +
    '<div class="kpi"><span class="kpi-label">Current account</span><span class="kpi-value">' + FACTS.currentAccount2024.value + '</span><span class="kpi-note">2024</span></div>' +
    '<div class="kpi"><span class="kpi-label">FX reserves</span><span class="kpi-value">' + FACTS.fxReserves2024.value + '</span><span class="kpi-note">Bank Indonesia, Dec 2024</span></div>' +
    '</div>' +
    '<div class="card"><div class="tabs" role="tablist">' +
    '<button class="tab active" data-tab="growth">Growth</button>' +
    '<button class="tab" data-tab="levels">Levels</button></div>' +
    '<div class="tab-panel" data-panel="growth">' +
    chartCard('chart-gdp', 'Real GDP growth, 2019–2024', 'Annual % change. The 2020 bar falls below zero: the first contraction since the 1998 Asian crisis.') +
    sourceLine('gdpGrowth') + '</div>' +
    '<div class="tab-panel" data-panel="levels" hidden>' +
    chartCard('chart-gdp-level', 'GDP at current prices, 2019–2024', 'Nominal GDP in the unit chosen below. Switch units to compare rupiah and dollar views.') +
    '<div class="unit-switch"><span>Show GDP in:</span>' +
    '<button class="unit-btn active" data-unit="rp">Rupiah (Rp tn)</button>' +
    '<button class="unit-btn" data-unit="usd">US dollars ($ bn)</button></div>' +
    sourceLine('gdpNominalRp') + '</div></div>' +
    '<div class="card"><h2>GDP by year</h2><p class="hint">Click a column heading to sort the table.</p>' +
    '<div class="table-scroll"><table class="sortable" id="gdp-table"><thead><tr>' +
    '<th data-key="0">Year</th><th data-key="1">GDP (Rp trillion)</th><th data-key="2">GDP per capita (US$)</th><th data-key="3">Real growth</th>' +
    '</tr></thead><tbody>' + rows + '</tbody></table></div>' +
    '<p class="source">Sources: ' + SERIES.gdpNominalRp.source + '; ' + SERIES.gdpPerCapitaUsd.source + '; ' + SERIES.gdpGrowth.source + '.</p></div>';
}

// ---------- Prices & Jobs ----------

function viewPricesJobs() {
  const y = state.year;
  return sectionHead('Prices & Jobs',
    'Prices and work, side by side: inflation ended 2024 at 1.57%, the lowest December reading in the series, ' +
    'while unemployment fell to 4.91% — below its pre-pandemic level.') +
    '<div class="kpi-grid">' +
    '<div class="kpi"><span class="kpi-label">Inflation, Dec ' + y + '</span><span class="kpi-value">' + SERIES.inflation.values[y].toFixed(2) + '%</span><span class="kpi-note">BPS, year-on-year</span></div>' +
    '<div class="kpi"><span class="kpi-label">Unemployment, Aug ' + y + '</span><span class="kpi-value">' + SERIES.unemployment.values[y].toFixed(2) + '%</span><span class="kpi-note">BPS Sakernas</span></div>' +
    '<div class="kpi"><span class="kpi-label">Labour force, Aug ' + y + '</span><span class="kpi-value">' + SERIES.labourForce.values[y].toFixed(2) + ' m</span><span class="kpi-note">BPS Sakernas</span></div>' +
    '<div class="kpi"><span class="kpi-label">Bank Indonesia target</span><span class="kpi-value">1.5–3.5%</span><span class="kpi-note">inflation target range</span></div>' +
    '</div>' +
    '<div class="card"><div class="tabs" role="tablist">' +
    '<button class="tab active" data-tab="inflation">Inflation</button>' +
    '<button class="tab" data-tab="jobs">Jobs</button></div>' +
    '<div class="tab-panel" data-panel="inflation">' +
    chartCard('chart-inflation', 'Inflation, December year-on-year, 2019–2024', 'Consumer prices. The 2022 spike followed the subsidised-fuel price rise; by December 2024 inflation was back to 1.57%.') +
    sourceLine('inflation') + '</div>' +
    '<div class="tab-panel" data-panel="jobs" hidden>' +
    chartCard('chart-unemployment', 'Open unemployment rate, August, 2019–2024', 'Share of the labour force without work. The 2020 peak of 7.07% was the pandemic shock; 2024 is the lowest since 2019.') +
    sourceLine('unemployment') + '</div></div>' +
    '<div class="card"><h2>Labour force by year</h2><p class="hint">Click a column heading to sort the table.</p>' +
    '<div class="table-scroll"><table class="sortable" id="jobs-table"><thead><tr>' +
    '<th data-key="0">Year</th><th data-key="1">Labour force (m)</th><th data-key="2">Unemployment (%)</th><th data-key="3">Inflation, Dec (%)</th>' +
    '</tr></thead><tbody>' +
    YEARS.map((yr) => '<tr><td class="num">' + yr + '</td><td class="num" data-value="' + SERIES.labourForce.values[yr] + '">' + SERIES.labourForce.values[yr].toFixed(2) +
      '</td><td class="num" data-value="' + SERIES.unemployment.values[yr] + '">' + SERIES.unemployment.values[yr].toFixed(2) +
      '</td><td class="num" data-value="' + SERIES.inflation.values[yr] + '">' + SERIES.inflation.values[yr].toFixed(2) + '</td></tr>').join('') +
    '</tbody></table></div>' +
    '<p class="source">Sources: ' + SERIES.labourForce.source + '; ' + SERIES.inflation.source + '.</p></div>';
}

// ---------- Poverty ----------

function viewPoverty() {
  const y = state.year;
  const pov = SERIES.povertyMar.values[y];
  return sectionHead('Poverty',
    'The share of Indonesians below the national poverty line fell to 9.03% in March 2024 — 25.22 million people — ' +
    'and kept falling to 8.57% by September 2024, the lowest on record.') +
    '<div class="kpi-grid">' +
    '<div class="kpi"><span class="kpi-label">Poverty rate, Mar ' + y + '</span><span class="kpi-value">' + pov.toFixed(2) + '%</span><span class="kpi-note">BPS</span></div>' +
    '<div class="kpi"><span class="kpi-label">People in poverty, Mar 2024</span><span class="kpi-value">' + FACTS.povertyPeopleMar2024.value + '</span><span class="kpi-note">BPS</span></div>' +
    '<div class="kpi"><span class="kpi-label">Urban poverty, Mar 2024</span><span class="kpi-value">' + FACTS.povertyUrbanMar2024.value + '</span><span class="kpi-note">BPS</span></div>' +
    '<div class="kpi"><span class="kpi-label">Rural poverty, Mar 2024</span><span class="kpi-value">' + FACTS.povertyRuralMar2024.value + '</span><span class="kpi-note">BPS</span></div>' +
    '<div class="kpi"><span class="kpi-label">Gini ratio, Mar 2024</span><span class="kpi-value">' + FACTS.giniMar2024.value + '</span><span class="kpi-note">0 = perfectly equal · BPS</span></div>' +
    '<div class="kpi"><span class="kpi-label">Latest: Sep 2024</span><span class="kpi-value">' + FACTS.povertySep2024.value + '</span><span class="kpi-note">lowest in the series · BPS</span></div>' +
    '</div>' +
    chartCard('chart-poverty', 'Poverty rate, March, 2019–2024', 'Share of the population below the national poverty line. The 2020–2021 rise is the pandemic; the decline since 2021 is steady.') +
    sourceLine('povertyMar') +
    '<div class="card"><h2>The urban–rural gap</h2><p>Rural poverty runs about two-thirds higher than urban poverty: ' +
    '11.79% against 7.09% in March 2024. Most poor Indonesians live in rural areas and work in agriculture, ' +
    'where incomes are seasonal and informal work is the norm. The poverty line itself is set province by province ' +
    'from the cost of a basic basket of food and non-food goods.</p>' +
    '<p class="source">Source: BPS — Statistics Indonesia, poverty statistics, March 2024.</p></div>';
}

// ---------- Trade ----------

function viewTrade() {
  const y = state.year;
  const bal = tradeBalance(y);
  const rows = YEARS.map((yr) => {
    const b = tradeBalance(yr);
    return '<tr><td class="num">' + yr + '</td><td class="num" data-value="' + SERIES.exports.values[yr] + '">$' + SERIES.exports.values[yr].toFixed(1) +
      '</td><td class="num" data-value="' + SERIES.imports.values[yr] + '">$' + SERIES.imports.values[yr].toFixed(1) +
      '</td><td class="num" data-value="' + b + '">' + (b >= 0 ? '+' : '') + '$' + b.toFixed(1) + '</td></tr>';
  }).join('');
  return sectionHead('Trade',
    'Indonesia has run a goods trade surplus every year since 2020. In 2024 exports reached US$ 264.7 billion ' +
    'against US$ 233.7 billion of imports — a US$ 31.0 billion surplus, the fifth in a row.') +
    '<div class="kpi-grid">' +
    '<div class="kpi"><span class="kpi-label">Exports, ' + y + '</span><span class="kpi-value">$' + SERIES.exports.values[y].toFixed(1) + ' bn</span><span class="kpi-note">World Bank WITS</span></div>' +
    '<div class="kpi"><span class="kpi-label">Imports, ' + y + '</span><span class="kpi-value">$' + SERIES.imports.values[y].toFixed(1) + ' bn</span><span class="kpi-note">World Bank WITS</span></div>' +
    '<div class="kpi"><span class="kpi-label">Trade balance, ' + y + '</span><span class="kpi-value">' + (bal >= 0 ? '+' : '') + '$' + bal.toFixed(1) + ' bn</span><span class="kpi-note">' + (bal >= 0 ? 'surplus' : 'deficit') + '</span></div>' +
    '<div class="kpi"><span class="kpi-label">Largest market</span><span class="kpi-value">China</span><span class="kpi-note">top export destination, 2024</span></div>' +
    '</div>' +
    '<div class="two-col">' +
    chartCard('chart-trade', 'Goods exports vs imports, 2019–2024', 'US$ billion. Teal is exports, orange is imports; the gap between them is the surplus.') +
    chartCard('chart-balance', 'Trade balance, 2019–2024', 'US$ billion. 2019 was the last deficit year; the 2022 surplus of US$ 54.5 billion is the series peak.') +
    '</div>' +
    '<p class="source">Source: World Bank WITS / UN Comtrade, merchandise trade, 2019–2024. Exports valued FOB, imports CIF.</p>' +
    '<div class="card"><h2>Goods trade by year</h2><p class="hint">Click a column heading to sort the table.</p>' +
    '<div class="table-scroll"><table class="sortable" id="trade-table"><thead><tr>' +
    '<th data-key="0">Year</th><th data-key="1">Exports (US$ bn)</th><th data-key="2">Imports (US$ bn)</th><th data-key="3">Balance (US$ bn)</th>' +
    '</tr></thead><tbody>' + rows + '</tbody></table></div>' +
    '<p class="source">Source: World Bank WITS / UN Comtrade, merchandise trade, 2019–2024.</p></div>' +
    '<div class="card"><h2>What Indonesia sells</h2><p>Coal, palm oil, nickel and other mineral products dominate ' +
    'exports, with manufactured goods — electronics, footwear, vehicles — growing fast. On the import side, ' +
    'machinery, fuels and raw materials for factories are the largest items: Indonesia imports what its ' +
    'industries need and exports what its land and mines produce.</p></div>';
}

// ---------- People & Society ----------

function viewPeople() {
  return sectionHead('People & Society',
    'Beyond the economy: Indonesians live longer and study longer than a generation ago. The Human Development ' +
    'Index reached 75.02 in 2024, up from 71.92 in 2019.') +
    '<div class="kpi-grid">' +
    '<div class="kpi"><span class="kpi-label">Life expectancy, 2024</span><span class="kpi-value">' + SERIES.lifeExpectancy.values[2024].toFixed(2) + ' yrs</span><span class="kpi-note">BPS</span></div>' +
    '<div class="kpi"><span class="kpi-label">Human Development Index, 2024</span><span class="kpi-value">75.02</span><span class="kpi-note">BPS</span></div>' +
    '<div class="kpi"><span class="kpi-label">Mean schooling, 2024</span><span class="kpi-value">' + FACTS.meanSchooling2024.value + '</span><span class="kpi-note">BPS</span></div>' +
    '<div class="kpi"><span class="kpi-label">Expected schooling, 2024</span><span class="kpi-value">' + FACTS.expectedSchooling2024.value + '</span><span class="kpi-note">BPS</span></div>' +
    '<div class="kpi"><span class="kpi-label">Adult literacy, 2020</span><span class="kpi-value">' + FACTS.literacy2020.value + '</span><span class="kpi-note">World Bank</span></div>' +
    '<div class="kpi"><span class="kpi-label">Internet users, 2024</span><span class="kpi-value">' + FACTS.internetUsers2024.value + '</span><span class="kpi-note">World Bank</span></div>' +
    '</div>' +
    '<div class="two-col">' +
    chartCard('chart-hdi', 'Human Development Index, 2019–2024', 'BPS index, 0–100. The index combines health, education and living standards.') +
    chartCard('chart-life', 'Life expectancy at birth, 2020–2024', 'Years. A newborn in 2024 could expect 74.15 years — up 0.78 years since 2020.') +
    '</div>' +
    sourceLine('hdi') +
    '<div class="card"><h2>Schooling and the internet</h2><p>Children starting school in 2024 could expect 13.21 years ' +
    'of education, and adults aged 25 and over had completed 8.85 years on average. Tertiary enrolment reached ' +
    '44.9% in 2023 (World Bank), and 72.8% of Indonesians used the internet in 2024 — the base on which the ' +
    'country’s digital economy is built.</p>' +
    '<p class="source">Sources: BPS — Statistics Indonesia, 2024; World Bank, World Development Indicators.</p></div>';
}

// ---------- Sources ----------

function viewSources() {
  const rows = [
    ['Population, GDP, inflation, unemployment, poverty, life expectancy, HDI, schooling', 'BPS — Statistics Indonesia (Badan Pusat Statistik)', '2019–2024', 'National accounts, Sakernas labour survey, poverty statistics, population estimates, HDI release'],
    ['GDP per capita, government debt', 'IMF — World Economic Outlook', '2019–2024', 'GDP in current US dollars; general government gross debt as % of GDP'],
    ['Goods exports and imports', 'World Bank WITS / UN Comtrade', '2019–2024', 'Merchandise trade, exports FOB, imports CIF, current US dollars'],
    ['Population structure, fertility, median age, urban share', 'United Nations — World Population Prospects 2024', '2024', 'Medium variant estimates'],
    ['Adult literacy, tertiary enrolment, internet users', 'World Bank — World Development Indicators', '2020–2024', 'Latest available year per indicator'],
    ['Inflation target range', 'Bank Indonesia', '2024', 'Target 1.5–3.5%'],
    ['Foreign exchange reserves', 'Bank Indonesia, via CIMB Niaga economics report', 'Dec 2024', 'US$ 155.7 billion'],
    ['Provincial populations', 'BPS — Statistics Indonesia, 2020 Population Census', '2020', 'Ten largest provinces'],
  ].map((r) => '<tr><td>' + r[0] + '</td><td>' + r[1] + '</td><td class="num">' + r[2] + '</td><td>' + r[3] + '</td></tr>').join('');
  return sectionHead('Sources & method',
    'Every figure on this site names its publisher and year, here and under each chart. Figures are reproduced ' +
    'as published; where a value is computed from published figures, the page says so.') +
    '<div class="card"><h2>Where the numbers come from</h2>' +
    '<div class="table-scroll"><table><thead><tr><th>Figures</th><th>Publisher</th><th>Years</th><th>Notes</th></tr></thead><tbody>' + rows + '</tbody></table></div></div>' +
    '<div class="card"><h2>Method notes</h2><ul class="notes">' +
    '<li><strong>Years.</strong> The year selector covers 2019–2024, the latest complete year across all series when this site was built (November 2026). Newer releases are noted on the overview where they exist.</li>' +
    '<li><strong>Inflation</strong> is the December year-on-year consumer price change published by BPS, not the annual average.</li>' +
    '<li><strong>Unemployment and the labour force</strong> come from the August round of the National Labour Force Survey (Sakernas).</li>' +
    '<li><strong>Poverty</strong> is measured against the national poverty line in March of each year; the September 2024 reading (8.57%) is the latest published.</li>' +
    '<li><strong>Trade</strong> covers goods only, in current US dollars; services are excluded.</li>' +
    '<li><strong>Computed values.</strong> Population density and GDP per capita in rupiah are arithmetic from the published figures and are labelled as computed.</li>' +
    '</ul></div>' +
    '<div class="card"><h2>About this site</h2><p>NusaStat is an independent, unofficial statistics showcase built ' +
    'for the make.fun best-national-statistics-site competition. It is not affiliated with BPS — Statistics Indonesia, ' +
    'the IMF, the World Bank or the United Nations, and it is not an official publication. Figures are reproduced ' +
    'for illustration and reference; for decisions, check the publisher’s own release.</p></div>';
}

// ---------- Router ----------

const VIEWS = {
  '/': viewOverview,
  '/population': viewPopulation,
  '/economy': viewEconomy,
  '/prices-jobs': viewPricesJobs,
  '/poverty': viewPoverty,
  '/trade': viewTrade,
  '/people': viewPeople,
  '/sources': viewSources,
};

export function currentRoute() {
  const hash = window.location.hash.replace(/^#/, '') || '/';
  return VIEWS[hash] ? hash : '/';
}

export function render() {
  const route = currentRoute();
  const view = document.getElementById('view');
  view.innerHTML = VIEWS[route]();
  document.querySelectorAll('.nav-link').forEach((a) => {
    a.classList.toggle('active', a.getAttribute('href') === '#' + route);
    if (route === '/' && a.getAttribute('href') === '#/') a.classList.add('active');
  });
  window.scrollTo(0, 0);
  bindControls(route);
  drawRouteCharts(route);
}

function bindControls(route) {
  document.querySelectorAll('.tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      const card = btn.closest('.card');
      card.querySelectorAll('.tab').forEach((t) => t.classList.toggle('active', t === btn));
      card.querySelectorAll('.tab-panel').forEach((p) => {
        p.hidden = p.dataset.panel !== btn.dataset.tab;
      });
      drawRouteCharts(route);
    });
  });
  document.querySelectorAll('.unit-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.economyUnit = btn.dataset.unit;
      document.querySelectorAll('.unit-btn').forEach((b) => b.classList.toggle('active', b === btn));
      drawRouteCharts(route);
    });
  });
  document.querySelectorAll('table.sortable').forEach(makeSortable);
  const search = document.getElementById('dir-search');
  if (search) {
    search.addEventListener('input', () => {
      const q = search.value.trim().toLowerCase();
      let shown = 0;
      document.querySelectorAll('#dir-table tbody tr').forEach((tr) => {
        const hit = tr.textContent.toLowerCase().includes(q);
        tr.style.display = hit ? '' : 'none';
        if (hit) shown += 1;
      });
      document.getElementById('dir-count').textContent = shown + ' of ' + DIRECTORY.length + ' indicators. Click a column heading to sort.';
    });
  }
}

// Click a table heading to sort that column; a second click reverses it.
// Cells carry data-value for numeric sorting, otherwise the cell text is used.
function makeSortable(table) {
  let direction = 1;
  let lastKey = null;
  table.querySelectorAll('th[data-key]').forEach((th) => {
    th.addEventListener('click', () => {
      const key = Number(th.dataset.key);
      direction = key === lastKey ? -direction : 1;
      lastKey = key;
      const tbody = table.querySelector('tbody');
      const rows = [...tbody.querySelectorAll('tr')];
      rows.sort((a, b) => {
        const ca = a.children[key];
        const cb = b.children[key];
        const va = ca.dataset.value !== undefined ? Number(ca.dataset.value) : ca.textContent.trim();
        const vb = cb.dataset.value !== undefined ? Number(cb.dataset.value) : cb.textContent.trim();
        if (typeof va === 'number' && typeof vb === 'number') return (va - vb) * direction;
        return String(va).localeCompare(String(vb)) * direction;
      });
      rows.forEach((r) => tbody.appendChild(r));
      table.querySelectorAll('th').forEach((h) => h.classList.remove('sorted-asc', 'sorted-desc'));
      th.classList.add(direction === 1 ? 'sorted-asc' : 'sorted-desc');
    });
  });
}

function drawRouteCharts(route) {
  const draw = (id, fn) => {
    const el = document.getElementById(id);
    if (el) fn(el);
  };
  if (route === '/') {
    draw('chart-gdp', (el) => drawBarChart(el, seriesValues('gdpGrowth'), { format: (v) => (v > 0 ? '+' : '') + v.toFixed(2) + '%', highlightYear: state.year }));
  }
  if (route === '/population') {
    draw('chart-pop', (el) => drawBarChart(el, seriesValues('population'), { format: (v) => v.toFixed(1), highlightYear: state.year }));
    draw('chart-provinces', (el) => drawHorizontalBars(el, PROVINCES_2020.map((p) => ({ name: p.name, value: p.population })), { format: (v) => v.toFixed(2) + ' m' }));
  }
  if (route === '/economy') {
    draw('chart-gdp', (el) => drawBarChart(el, seriesValues('gdpGrowth'), { format: (v) => (v > 0 ? '+' : '') + v.toFixed(2) + '%', highlightYear: state.year }));
    draw('chart-gdp-level', (el) => {
      if (state.economyUnit === 'usd') {
        // US$ GDP derived from the published per-capita figure times population.
        drawBarChart(el, YEARS.map((y) => ({ year: y, value: +(SERIES.gdpPerCapitaUsd.values[y] * SERIES.population.values[y] / 1000).toFixed(0) })), {
          format: (v) => '$' + v.toLocaleString('en-US') + ' bn', highlightYear: state.year,
        });
      } else {
        drawBarChart(el, seriesValues('gdpNominalRp'), { format: (v) => 'Rp ' + v.toLocaleString('en-US'), highlightYear: state.year });
      }
    });
  }
  if (route === '/prices-jobs') {
    draw('chart-inflation', (el) => drawLineChart(el, seriesValues('inflation'), { format: (v) => v.toFixed(2) + '%', highlightYear: state.year }));
    draw('chart-unemployment', (el) => drawLineChart(el, seriesValues('unemployment'), { format: (v) => v.toFixed(2) + '%', highlightYear: state.year }));
  }
  if (route === '/poverty') {
    draw('chart-poverty', (el) => drawBarChart(el, seriesValues('povertyMar'), { format: (v) => v.toFixed(2) + '%', highlightYear: state.year }));
  }
  if (route === '/trade') {
    draw('chart-trade', (el) => drawGroupedBars(el, seriesValues('exports'), seriesValues('imports'), {
      format: (v) => '$' + v.toFixed(0) + ' bn', leftLabel: 'Exports', rightLabel: 'Imports',
    }));
    draw('chart-balance', (el) => drawBarChart(el, YEARS.map((y) => ({ year: y, value: tradeBalance(y) })), {
      format: (v) => (v >= 0 ? '+' : '') + '$' + v.toFixed(1) + ' bn', highlightYear: state.year,
    }));
  }
  if (route === '/people') {
    draw('chart-hdi', (el) => drawLineChart(el, seriesValues('hdi'), { format: (v) => v.toFixed(2), highlightYear: state.year }));
    draw('chart-life', (el) => drawLineChart(el, seriesValues('lifeExpectancy'), { format: (v) => v.toFixed(2), highlightYear: state.year }));
  }
}
