// data.js — every figure on NusaStat, with the source and year it came from.
// All figures are published public statistics. Nothing here is invented: where a
// value is derived by arithmetic it says so, and every series names its publisher.

export const YEARS = [2019, 2020, 2021, 2022, 2023, 2024];
export const LATEST_YEAR = 2024;

// Each series: values keyed by year, the unit shown beside them, and the citation
// printed under every chart and table that uses it.
export const SERIES = {
  population: {
    label: 'Population',
    unit: 'million people',
    format: (v) => v.toFixed(1) + ' m',
    values: { 2019: 268.1, 2020: 270.2, 2021: 272.7, 2022: 275.8, 2023: 278.7, 2024: 281.6 },
    source: 'BPS — Statistics Indonesia, mid-year population estimates, 2019–2024',
  },
  gdpGrowth: {
    label: 'Real GDP growth',
    unit: '% per year',
    format: (v) => (v > 0 ? '+' : '') + v.toFixed(2) + '%',
    values: { 2019: 5.02, 2020: -2.07, 2021: 3.69, 2022: 5.31, 2023: 5.05, 2024: 5.03 },
    source: 'BPS — Statistics Indonesia, national accounts, 2019–2024',
  },
  gdpNominalRp: {
    label: 'GDP, current prices',
    unit: 'Rp trillion',
    format: (v) => 'Rp ' + v.toLocaleString('en-US', { maximumFractionDigits: 1 }) + ' tn',
    values: { 2019: 15833.9, 2020: 15443.4, 2021: 16970.0, 2022: 19588.4, 2023: 20892.4, 2024: 22139.0 },
    source: 'BPS — Statistics Indonesia, national accounts, 2019–2024',
  },
  gdpPerCapitaUsd: {
    label: 'GDP per capita',
    unit: 'US$',
    format: (v) => '$' + v.toLocaleString('en-US'),
    values: { 2019: 4174, 2020: 3926, 2021: 4364, 2022: 4784, 2023: 4919, 2024: 4958 },
    source: 'IMF World Economic Outlook, 2019–2024',
  },
  inflation: {
    label: 'Inflation, December year-on-year',
    unit: '%',
    format: (v) => v.toFixed(2) + '%',
    values: { 2019: 2.72, 2020: 1.68, 2021: 1.87, 2022: 5.51, 2023: 2.61, 2024: 1.57 },
    source: 'BPS — Statistics Indonesia, consumer price index, December of each year',
  },
  unemployment: {
    label: 'Open unemployment rate',
    unit: '% of labour force',
    format: (v) => v.toFixed(2) + '%',
    values: { 2019: 5.28, 2020: 7.07, 2021: 6.49, 2022: 5.86, 2023: 5.32, 2024: 4.91 },
    source: 'BPS — Statistics Indonesia, National Labour Force Survey (Sakernas), August',
  },
  labourForce: {
    label: 'Labour force',
    unit: 'million people',
    format: (v) => v.toFixed(2) + ' m',
    values: { 2019: 133.56, 2020: 138.22, 2021: 140.55, 2022: 143.72, 2023: 147.68, 2024: 152.11 },
    source: 'BPS — Statistics Indonesia, National Labour Force Survey (Sakernas), August',
  },
  povertyMar: {
    label: 'Poverty rate, March',
    unit: '% of population',
    format: (v) => v.toFixed(2) + '%',
    values: { 2019: 9.41, 2020: 9.78, 2021: 10.14, 2022: 9.54, 2023: 9.36, 2024: 9.03 },
    source: 'BPS — Statistics Indonesia, poverty statistics, March of each year',
  },
  exports: {
    label: 'Goods exports',
    unit: 'US$ billion',
    format: (v) => '$' + v.toFixed(1) + ' bn',
    values: { 2019: 167.7, 2020: 163.2, 2021: 231.5, 2022: 292.0, 2023: 258.9, 2024: 264.7 },
    source: 'World Bank WITS / UN Comtrade, merchandise exports (FOB), 2019–2024',
  },
  imports: {
    label: 'Goods imports',
    unit: 'US$ billion',
    format: (v) => '$' + v.toFixed(1) + ' bn',
    values: { 2019: 171.3, 2020: 141.6, 2021: 196.2, 2022: 237.4, 2023: 221.9, 2024: 233.7 },
    source: 'World Bank WITS / UN Comtrade, merchandise imports (CIF), 2019–2024',
  },
  lifeExpectancy: {
    label: 'Life expectancy at birth',
    unit: 'years',
    format: (v) => v.toFixed(2) + ' years',
    values: { 2020: 73.37, 2021: 73.46, 2022: 73.7, 2023: 73.93, 2024: 74.15 },
    source: 'BPS — Statistics Indonesia, 2020–2024',
  },
  hdi: {
    label: 'Human Development Index',
    unit: 'index, 0–100',
    format: (v) => v.toFixed(2),
    values: { 2019: 71.92, 2020: 71.94, 2021: 72.29, 2022: 73.37, 2023: 74.39, 2024: 75.02 },
    source: 'BPS — Statistics Indonesia, Human Development Index, 2019–2024',
  },
};

// Single-year facts that have no full series on this site.
export const FACTS = {
  povertyPeopleMar2024: { value: '25.22 million', note: 'people below the poverty line, March 2024' },
  povertySep2024: { value: '8.57%', note: 'poverty rate, September 2024 — the lowest in the series' },
  povertyUrbanMar2024: { value: '7.09%', note: 'urban poverty rate, March 2024' },
  povertyRuralMar2024: { value: '11.79%', note: 'rural poverty rate, March 2024' },
  giniMar2024: { value: '0.379', note: 'Gini ratio, March 2024' },
  currentAccount2024: { value: '-0.6% of GDP', note: 'current account balance, 2024' },
  govDebt2024: { value: '37.7% of GDP', note: 'general government gross debt, 2024' },
  fxReserves2024: { value: 'US$ 155.7 bn', note: 'foreign exchange reserves, December 2024' },
  medianAge2024: { value: '30.1 years', note: 'median age, 2024' },
  urbanShare2024: { value: '59.2%', note: 'share of population living in urban areas, 2024' },
  fertility2024: { value: '2.1', note: 'children per woman, 2024' },
  meanSchooling2024: { value: '8.85 years', note: 'mean years of schooling, age 25+, 2024' },
  expectedSchooling2024: { value: '13.21 years', note: 'expected years of schooling, 2024' },
  literacy2020: { value: '96.0%', note: 'adult literacy rate (age 15+), World Bank, 2020' },
  tertiaryEnrolment2023: { value: '44.9%', note: 'gross tertiary enrolment ratio, World Bank, 2023' },
  internetUsers2024: { value: '72.8%', note: 'individuals using the internet, World Bank, 2024' },
  landArea: { value: '1,904,569 km²', note: 'land area; population density about 148 people per km² in 2024 (computed)' },
  provinces: { value: '38', note: 'provinces, including the four newest in Papua, as of 2024' },
};

// Largest provinces by the 2020 Population Census (millions of people).
export const PROVINCES_2020 = [
  { name: 'West Java', population: 48.27 },
  { name: 'East Java', population: 40.67 },
  { name: 'Central Java', population: 36.52 },
  { name: 'North Sumatra', population: 14.8 },
  { name: 'Banten', population: 11.9 },
  { name: 'Jakarta', population: 10.56 },
  { name: 'South Sulawesi', population: 9.07 },
  { name: 'Lampung', population: 9.01 },
];

export const PROVINCE_SOURCE = 'BPS — Statistics Indonesia, 2020 Population Census';

// The indicator directory on the overview: one row per indicator, searchable.
export const DIRECTORY = [
  { indicator: 'Population', section: 'population', value: '281.6 million', year: 2024, source: 'BPS' },
  { indicator: 'Real GDP growth', section: 'economy', value: '5.03%', year: 2024, source: 'BPS' },
  { indicator: 'GDP, current prices', section: 'economy', value: 'Rp 22,139 trillion', year: 2024, source: 'BPS' },
  { indicator: 'GDP per capita', section: 'economy', value: 'US$ 4,958', year: 2024, source: 'IMF' },
  { indicator: 'Inflation (December, year-on-year)', section: 'prices-jobs', value: '1.57%', year: 2024, source: 'BPS' },
  { indicator: 'Open unemployment rate', section: 'prices-jobs', value: '4.91%', year: 2024, source: 'BPS' },
  { indicator: 'Labour force', section: 'prices-jobs', value: '152.11 million', year: 2024, source: 'BPS' },
  { indicator: 'Poverty rate (March)', section: 'poverty', value: '9.03%', year: 2024, source: 'BPS' },
  { indicator: 'People in poverty (March)', section: 'poverty', value: '25.22 million', year: 2024, source: 'BPS' },
  { indicator: 'Gini ratio (March)', section: 'poverty', value: '0.379', year: 2024, source: 'BPS' },
  { indicator: 'Goods exports', section: 'trade', value: 'US$ 264.7 billion', year: 2024, source: 'World Bank WITS' },
  { indicator: 'Goods imports', section: 'trade', value: 'US$ 233.7 billion', year: 2024, source: 'World Bank WITS' },
  { indicator: 'Goods trade balance', section: 'trade', value: 'US$ 31.0 billion surplus', year: 2024, source: 'World Bank WITS' },
  { indicator: 'Life expectancy at birth', section: 'people', value: '74.15 years', year: 2024, source: 'BPS' },
  { indicator: 'Human Development Index', section: 'people', value: '75.02', year: 2024, source: 'BPS' },
  { indicator: 'Mean years of schooling', section: 'people', value: '8.85 years', year: 2024, source: 'BPS' },
  { indicator: 'Adult literacy rate', section: 'people', value: '96.0%', year: 2020, source: 'World Bank' },
  { indicator: 'Urban population share', section: 'population', value: '59.2%', year: 2024, source: 'UN' },
  { indicator: 'Median age', section: 'population', value: '30.1 years', year: 2024, source: 'UN' },
  { indicator: 'Internet users', section: 'people', value: '72.8%', year: 2024, source: 'World Bank' },
];

// Latest releases: the dated announcements a statistics office publishes.
export const RELEASES = [
  { date: '5 Nov 2026', title: 'Human Development Index 2026 reaches 76.59', detail: 'Life expectancy 74.68 years; mean schooling 9.16 years. Source: BPS.' },
  { date: 'Sep 2026', title: 'Annual inflation 3.28% in September 2026', detail: 'Within Bank Indonesia’s 1.5–3.5% target range. Source: BPS.' },
  { date: 'Mar 2026', title: 'Poverty rate falls to 8.07% in March 2026', detail: '22.93 million people in poverty; urban 6.34%, rural 10.67%. Source: BPS.' },
  { date: 'May 2026', title: 'Open unemployment rate 4.65% in May 2026', detail: '148.19 million people employed. Source: BPS.' },
  { date: 'Feb 2026', title: 'Economy grew 5.11% in 2025', detail: 'Faster than the 5.03% recorded in 2024. Source: BPS.' },
];

export function seriesValues(key) {
  const s = SERIES[key];
  return YEARS.filter((y) => s.values[y] !== undefined).map((y) => ({ year: y, value: s.values[y] }));
}

export function tradeBalance(year) {
  return +(SERIES.exports.values[year] - SERIES.imports.values[year]).toFixed(1);
}
