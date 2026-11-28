// State and arithmetic for Hearth & Ledger. Everything the site shows is
// computed here from the transaction list, so no figure can drift out of
// step with another. Data lives in localStorage; the seed in data.js is
// used on first visit and whenever the household resets its demo data.

import { BUDGETS, BILLS, CATEGORIES, GOALS, HOUSEHOLD, TRANSACTIONS } from './data.js';

export const STORAGE_KEY = 'hearth-ledger-v1';

export const MONTH_LABELS = { '2026-10': 'October 2026', '2026-11': 'November 2026' };

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

export function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && Array.isArray(parsed.transactions) && parsed.budgets && parsed.goals && parsed.bills) return parsed;
    }
  } catch {
    // A damaged save falls back to the seed data below.
  }
  return seedState();
}

export function seedState() {
  return {
    month: HOUSEHOLD.currentMonth,
    transactions: clone(TRANSACTIONS),
    budgets: { ...BUDGETS },
    goals: clone(GOALS),
    bills: clone(BILLS),
  };
}

export function saveState(state) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

export function monthOf(date) {
  return String(date).slice(0, 7);
}

export function monthLabel(month) {
  return MONTH_LABELS[month] ?? month;
}

export function money(amount) {
  return `$${Number(amount).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

export function money0(amount) {
  return `$${Math.round(Number(amount)).toLocaleString('en-US')}`;
}

export function categoryOf(id) {
  return CATEGORIES.find((c) => c.id === id) ?? { id, label: id, color: '#718096' };
}

// Summary for one month. Savings transfers count as "moved to savings",
// not as spending, so income - spent - saved = money still unassigned.
export function monthSummary(state, month) {
  const rows = state.transactions.filter((t) => monthOf(t.date) === month);
  const income = rows.filter((t) => t.type === 'income').reduce((s, t) => s + t.amount, 0);
  const saved = rows
    .filter((t) => t.type === 'expense' && t.category === 'savings')
    .reduce((s, t) => s + t.amount, 0);
  const spent = rows
    .filter((t) => t.type === 'expense' && t.category !== 'savings')
    .reduce((s, t) => s + t.amount, 0);
  const byCategory = {};
  for (const c of CATEGORIES) byCategory[c.id] = 0;
  for (const t of rows) {
    if (t.type !== 'expense') continue;
    byCategory[t.category] = (byCategory[t.category] ?? 0) + t.amount;
  }
  return {
    income,
    spent,
    saved,
    left: income - spent - saved,
    savingsRate: income > 0 ? (saved / income) * 100 : 0,
    byCategory,
    count: rows.length,
  };
}

export function budgetRows(state, month) {
  const summary = monthSummary(state, month);
  return CATEGORIES.filter((c) => c.id !== 'savings').map((c) => {
    const budget = state.budgets[c.id] ?? 0;
    const spent = summary.byCategory[c.id] ?? 0;
    return { ...c, budget, spent, left: budget - spent, pct: budget > 0 ? (spent / budget) * 100 : 0 };
  });
}

export function savingsRow(state, month) {
  const summary = monthSummary(state, month);
  const budget = state.budgets.savings ?? 0;
  return { id: 'savings', label: 'Savings', color: '#e8a13a', budget, spent: summary.saved, left: budget - summary.saved, pct: budget > 0 ? (summary.saved / budget) * 100 : 0 };
}

export function monthTotals(state) {
  return HOUSEHOLD.months.map((m) => ({ month: m, ...monthSummary(state, m) }));
}

export function nextId(prefix) {
  return `${prefix}-${Date.now().toString(36)}-${Math.floor(Math.random() * 1000)}`;
}

export function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
}

// "Needs" are housing, groceries, utilities, transport, health and kids;
// "wants" are dining, entertainment, shopping and other. Used by the
// 50/30/20 calculator so its comparison comes from the same data.
export const NEEDS = ['housing', 'groceries', 'utilities', 'transport', 'health', 'kids'];
export const WANTS = ['dining', 'entertainment', 'shopping', 'other'];

export function needsWants(state, month) {
  const summary = monthSummary(state, month);
  const needs = NEEDS.reduce((s, id) => s + (summary.byCategory[id] ?? 0), 0);
  const wants = WANTS.reduce((s, id) => s + (summary.byCategory[id] ?? 0), 0);
  return { needs, wants, saved: summary.saved, income: summary.income };
}
