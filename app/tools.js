// The calculators on the Tools page. They update their answers in place
// as the household types, without re-rendering the page (so the field
// being typed in never loses focus).

import { money } from './store.js';

function num(id, fallback = 0) {
  const el = document.getElementById(id);
  if (!el) return fallback;
  const v = Number(el.value);
  return Number.isFinite(v) && v >= 0 ? v : fallback;
}

function setText(id, text) {
  const el = document.getElementById(id);
  if (el) el.textContent = text;
}

export function updateCalculators() {
  // 50/30/20 split.
  const income = num('calc-income', 0);
  setText('calc-needs', money(income * 0.5));
  setText('calc-wants', money(income * 0.3));
  setText('calc-savings', money(income * 0.2));

  // Goal planner.
  const target = num('plan-target', 0);
  const saved = num('plan-saved', 0);
  const monthly = num('plan-monthly', 0);
  const result = document.getElementById('plan-result');
  if (result) {
    if (target <= 0) result.textContent = 'Enter a goal amount above $0.';
    else if (saved >= target) result.textContent = `Already there — ${money(saved)} saved against a ${money(target)} goal.`;
    else if (monthly <= 0) result.textContent = 'Enter a monthly contribution above $0.';
    else {
      const months = Math.ceil((target - saved) / monthly);
      const finish = new Date(2026, 10 + months, 1);
      const label = finish.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
      result.textContent = `${money(target - saved)} to go at ${money(monthly)} a month: about ${months} month${months === 1 ? '' : 's'} — done around ${label}.`;
    }
  }

  // Weekly habit cost.
  const weekly = num('habit-weekly', 0);
  const name = (document.getElementById('habit-name')?.value || 'This habit').trim() || 'This habit';
  setText(
    'habit-result',
    `${name}: ${money(weekly)} a week is ${money(weekly * 52)} a year, ${money(weekly * 4.33)} in an average month.`,
  );
}
