// charts.js — draws every chart on NusaStat on <canvas>, from data.js series only.
// No chart library is used: these two small functions are the whole chart engine.

const INK = '#123f3a';
const TEAL = '#0e6b5c';
const TEAL_SOFT = '#7fb8ad';
const CORAL = '#d9622b';
const SAND = '#e9e2d2';
const GRID = '#d8d2c2';

function setupCanvas(canvas) {
  const dpr = window.devicePixelRatio || 1;
  const width = canvas.clientWidth;
  const height = canvas.clientHeight;
  canvas.width = Math.round(width * dpr);
  canvas.height = Math.round(height * dpr);
  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return { ctx, width, height };
}

function niceBounds(values) {
  let min = Math.min(...values);
  let max = Math.max(...values);
  if (min > 0) min = Math.min(0, min);
  if (max < 0) max = 0;
  const pad = (max - min) * 0.12 || 1;
  return { min: min - pad, max: max + pad };
}

function drawAxes(ctx, box, bounds, ticks) {
  ctx.strokeStyle = GRID;
  ctx.fillStyle = '#5c665f';
  ctx.font = '11px system-ui, sans-serif';
  ctx.textAlign = 'right';
  ctx.lineWidth = 1;
  ticks.forEach((t) => {
    const y = box.top + ((bounds.max - t) / (bounds.max - bounds.min)) * box.height;
    ctx.beginPath();
    ctx.moveTo(box.left, y);
    ctx.lineTo(box.left + box.width, y);
    ctx.stroke();
    ctx.fillText(String(t), box.left - 6, y + 4);
  });
  // zero line, drawn darker so a negative year (2020 GDP) reads clearly
  if (bounds.min < 0 && bounds.max > 0) {
    const y0 = box.top + ((bounds.max - 0) / (bounds.max - bounds.min)) * box.height;
    ctx.strokeStyle = '#8a938c';
    ctx.beginPath();
    ctx.moveTo(box.left, y0);
    ctx.lineTo(box.left + box.width, y0);
    ctx.stroke();
  }
}

// A vertical bar chart. `points` is [{year, value}], `highlightYear` gets the
// coral bar, the rest are teal. Negative values grow downward from the zero line.
export function drawBarChart(canvas, points, options = {}) {
  const { ctx, width, height } = setupCanvas(canvas);
  const values = points.map((p) => p.value);
  const bounds = niceBounds(values);
  const box = { left: 46, top: 14, width: width - 58, height: height - 44 };
  const format = options.format || ((v) => String(v));
  const ticks = options.ticks || defaultTicks(bounds);
  drawAxes(ctx, box, bounds, ticks);
  const slot = box.width / points.length;
  const barWidth = Math.min(46, slot * 0.58);
  const yFor = (v) => box.top + ((bounds.max - v) / (bounds.max - bounds.min)) * box.height;
  const y0 = yFor(0);
  points.forEach((p, i) => {
    const x = box.left + slot * i + (slot - barWidth) / 2;
    const y = yFor(p.value);
    ctx.fillStyle = p.year === options.highlightYear ? CORAL : TEAL;
    const top = Math.min(y, y0);
    ctx.fillRect(x, top, barWidth, Math.max(2, Math.abs(y - y0)));
    ctx.fillStyle = INK;
    ctx.font = 'bold 11px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(format(p.value), x + barWidth / 2, top - 5);
    ctx.fillStyle = '#5c665f';
    ctx.font = '11px system-ui, sans-serif';
    ctx.fillText(String(p.year), x + barWidth / 2, box.top + box.height + 16);
  });
  attachTooltip(canvas, points, { format, highlightYear: options.highlightYear });
}

function defaultTicks(bounds) {
  const span = bounds.max - bounds.min;
  const step = span > 100 ? 50 : span > 20 ? 10 : span > 5 ? 2 : 1;
  const ticks = [];
  for (let t = Math.ceil(bounds.min / step) * step; t <= bounds.max; t += step) ticks.push(t);
  return ticks;
}

// A line chart with a dot per year and a filled area under the line.
export function drawLineChart(canvas, points, options = {}) {
  const { ctx, width, height } = setupCanvas(canvas);
  const values = points.map((p) => p.value);
  const bounds = niceBounds(values);
  const box = { left: 46, top: 14, width: width - 58, height: height - 44 };
  const format = options.format || ((v) => String(v));
  const ticks = options.ticks || defaultTicks(bounds);
  drawAxes(ctx, box, bounds, ticks);
  const xFor = (i) => box.left + (i / (points.length - 1)) * box.width;
  const yFor = (v) => box.top + ((bounds.max - v) / (bounds.max - bounds.min)) * box.height;
  const y0 = yFor(Math.max(bounds.min, 0));
  ctx.beginPath();
  points.forEach((p, i) => (i === 0 ? ctx.moveTo(xFor(i), yFor(p.value)) : ctx.lineTo(xFor(i), yFor(p.value))));
  ctx.strokeStyle = TEAL;
  ctx.lineWidth = 2.5;
  ctx.stroke();
  ctx.lineTo(xFor(points.length - 1), y0);
  ctx.lineTo(xFor(0), y0);
  ctx.closePath();
  ctx.fillStyle = 'rgba(14, 107, 92, 0.10)';
  ctx.fill();
  points.forEach((p, i) => {
    const x = xFor(i);
    const y = yFor(p.value);
    ctx.beginPath();
    ctx.arc(x, y, p.year === options.highlightYear ? 6 : 4, 0, Math.PI * 2);
    ctx.fillStyle = p.year === options.highlightYear ? CORAL : '#fff';
    ctx.fill();
    ctx.strokeStyle = p.year === options.highlightYear ? CORAL : TEAL;
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = INK;
    ctx.font = 'bold 11px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(format(p.value), x, y - 10);
    ctx.fillStyle = '#5c665f';
    ctx.font = '11px system-ui, sans-serif';
    ctx.fillText(String(p.year), x, box.top + box.height + 16);
  });
  attachTooltip(canvas, points, { format, highlightYear: options.highlightYear });
}

// A grouped bar chart: two series side by side per year (exports vs imports).
export function drawGroupedBars(canvas, leftPoints, rightPoints, options = {}) {
  const { ctx, width, height } = setupCanvas(canvas);
  const values = [...leftPoints, ...rightPoints].map((p) => p.value);
  const bounds = niceBounds(values);
  const box = { left: 46, top: 14, width: width - 58, height: height - 44 };
  const format = options.format || ((v) => String(v));
  drawAxes(ctx, box, bounds, options.ticks || defaultTicks(bounds));
  const slot = box.width / leftPoints.length;
  const barWidth = Math.min(30, slot * 0.3);
  const yFor = (v) => box.top + ((bounds.max - v) / (bounds.max - bounds.min)) * box.height;
  const y0 = yFor(0);
  leftPoints.forEach((p, i) => {
    const cx = box.left + slot * i + slot / 2;
    const y = yFor(p.value);
    ctx.fillStyle = TEAL;
    ctx.fillRect(cx - barWidth - 2, y, barWidth, Math.max(2, y0 - y));
    const q = rightPoints[i];
    const yq = yFor(q.value);
    ctx.fillStyle = CORAL;
    ctx.fillRect(cx + 2, yq, barWidth, Math.max(2, y0 - yq));
    ctx.fillStyle = '#5c665f';
    ctx.font = '11px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(String(p.year), cx, box.top + box.height + 16);
  });
  // legend
  ctx.font = '12px system-ui, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillStyle = TEAL;
  ctx.fillRect(box.left, 0, 10, 10);
  ctx.fillStyle = INK;
  ctx.fillText(options.leftLabel || 'Series 1', box.left + 15, 9);
  const lw = ctx.measureText(options.leftLabel || 'Series 1').width;
  ctx.fillStyle = CORAL;
  ctx.fillRect(box.left + 24 + lw, 0, 10, 10);
  ctx.fillStyle = INK;
  ctx.fillText(options.rightLabel || 'Series 2', box.left + 39 + lw, 9);
}

// A horizontal bar list (provinces): drawn as HTML-free canvas bars.
export function drawHorizontalBars(canvas, rows, options = {}) {
  const { ctx, width, height } = setupCanvas(canvas);
  const max = Math.max(...rows.map((r) => r.value));
  const rowH = height / rows.length;
  const labelW = 118;
  const barX = labelW;
  const barMaxW = width - barX - 52;
  rows.forEach((r, i) => {
    const y = rowH * i + rowH / 2;
    ctx.fillStyle = INK;
    ctx.font = '12px system-ui, sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText(r.name, labelW - 8, y + 4);
    const w = (r.value / max) * barMaxW;
    ctx.fillStyle = i === 0 ? CORAL : TEAL;
    ctx.fillRect(barX, y - 9, w, 18);
    ctx.fillStyle = INK;
    ctx.textAlign = 'left';
    ctx.fillText((options.format || ((v) => String(v)))(r.value), barX + w + 6, y + 4);
  });
}

// Hover tooltip: shows "year — value" near the cursor over a chart.
function attachTooltip(canvas, points, options) {
  if (canvas._tooltipBound) return;
  canvas._tooltipBound = true;
  const tip = document.createElement('div');
  tip.className = 'chart-tip';
  tip.hidden = true;
  canvas.parentElement.style.position = 'relative';
  canvas.parentElement.appendChild(tip);
  canvas.addEventListener('mousemove', (e) => {
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const slot = rect.width / points.length;
    const i = Math.max(0, Math.min(points.length - 1, Math.floor(x / slot)));
    const p = points[i];
    tip.textContent = p.year + ': ' + options.format(p.value);
    tip.hidden = false;
    tip.style.left = Math.min(rect.width - 90, Math.max(0, x - 40)) + 'px';
    tip.style.top = '2px';
  });
  canvas.addEventListener('mouseleave', () => {
    tip.hidden = true;
  });
}
