// Small inline-SVG charts. No library, no network: the site draws its own
// charts from the numbers in store.js.

import { money0 } from './store.js';

// A donut of spending by category. `parts` is [{label, value, color}].
// Returns an SVG string plus a legend list. Slices under 2% are folded
// into "Smaller items" so the chart stays readable.
export function donut(parts, size = 220) {
  const total = parts.reduce((s, p) => s + p.value, 0);
  const shown = [];
  let rest = 0;
  for (const p of parts) {
    if (total > 0 && p.value / total < 0.02) rest += p.value;
    else shown.push(p);
  }
  if (rest > 0) shown.push({ label: 'Smaller items', value: rest, color: '#cbd5e0' });
  const r = 84;
  const cx = size / 2;
  const cy = size / 2;
  const circ = 2 * Math.PI * r;
  let offset = 0;
  const circles = shown
    .map((p) => {
      const frac = total > 0 ? p.value / total : 0;
      const dash = frac * circ;
      const gap = Math.max(circ - dash, 0);
      const svg = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${p.color}" stroke-width="34" stroke-dasharray="${dash.toFixed(1)} ${gap.toFixed(1)}" stroke-dashoffset="${(-offset).toFixed(1)}" />`;
      offset += dash;
      return svg;
    })
    .join('');
  const legend = shown
    .map(
      (p) =>
        `<li><span class="swatch" style="background:${p.color}"></span>${p.label} <strong>${money0(p.value)}</strong></li>`,
    )
    .join('');
  return `<div class="donut-wrap">
    <svg viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" role="img" aria-label="Spending by category, total ${money0(total)}">
      <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#edf2f7" stroke-width="34" />
      ${circles}
      <text x="${cx}" y="${cy - 6}" text-anchor="middle" class="donut-total">${money0(total)}</text>
      <text x="${cx}" y="${cy + 18}" text-anchor="middle" class="donut-caption">spent</text>
    </svg>
    <ul class="legend">${legend}</ul>
  </div>`;
}

// Paired bars comparing two months' spending, income and savings.
export function monthBars(months) {
  const max = Math.max(...months.flatMap((m) => [m.income, m.spent, m.saved]), 1);
  const rows = months
    .map((m) => {
      const bar = (value, color, label) => {
        const pct = Math.max((value / max) * 100, 1.5);
        return `<div class="bar-row"><span class="bar-label">${label}</span><div class="bar-track"><div class="bar-fill" style="width:${pct.toFixed(1)}%;background:${color}"></div></div><span class="bar-value">${money0(value)}</span></div>`;
      };
      return `<div class="month-bars"><h3>${m.label}</h3>
        ${bar(m.income, '#1e4d3b', 'Income')}
        ${bar(m.spent, '#c05621', 'Spent')}
        ${bar(m.saved, '#e8a13a', 'Saved')}
      </div>`;
    })
    .join('');
  return `<div class="bars">${rows}</div>`;
}
