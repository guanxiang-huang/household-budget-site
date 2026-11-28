// Hearth & Ledger: routing and wiring. The site is one page with hash
// routes — #/ (dashboard), #/transactions, #/budgets, #/goals, #/bills,
// #/tools — so every section is reached by a link and the back button
// works. window.__shotReady is false while a page renders and true once
// it is on screen, so a screenshot script knows when to capture.

import { loadState, monthLabel, nextId, saveState, seedState } from './store.js';
import { budgetsView, dashboardView, goalsView, billsView, notFoundView, toolsView, transactionsView } from './views.js';
import { updateCalculators } from './tools.js';

const app = document.getElementById('app');
let state = loadState();
let editingTxn = null;

const ROUTES = {
  '': dashboardView,
  transactions: (s) => transactionsView(s, editingTxn),
  budgets: budgetsView,
  goals: goalsView,
  bills: billsView,
  tools: toolsView,
};

function route() {
  const hash = location.hash.replace(/^#\/?/, '').split('?')[0];
  return ROUTES[hash] ? hash : null;
}

function render() {
  window.__shotReady = false;
  const name = route();
  document.querySelectorAll('nav a').forEach((a) => {
    const href = a.getAttribute('href') ?? '';
    a.setAttribute('aria-current', href === `#/${name ?? ''}` || (name === '' && href === '#/') ? 'page' : 'false');
  });
  app.innerHTML = name === null ? notFoundView() : ROUTES[name](state);
  document.title = `${name === '' || name === null ? 'Dashboard' : name[0].toUpperCase() + name.slice(1)} | Hearth & Ledger`;
  window.scrollTo(0, 0);
  updateCalculators();
  window.__shotReady = true;
}

function rerender() {
  saveState(state);
  render();
}

function formData(form) {
  return Object.fromEntries(new FormData(form).entries());
}

function moneyField(value) {
  const n = Number(value);
  return Number.isFinite(n) && n > 0 ? Math.round(n * 100) / 100 : null;
}

document.addEventListener('submit', (event) => {
  const form = event.target;
  if (!(form instanceof HTMLFormElement)) return;
  event.preventDefault();
  const data = formData(form);
  const kind = form.dataset.form;

  if (kind === 'add-transaction' || kind === 'edit-transaction') {
    const amount = moneyField(data.amount);
    if (!amount || !data.date || !data.note?.trim()) return;
    if (kind === 'edit-transaction' && data.id) {
      const txn = state.transactions.find((t) => t.id === data.id);
      if (txn) {
        txn.date = data.date;
        txn.type = data.type;
        txn.category = data.type === 'income' ? 'income' : data.category;
        txn.note = data.note.trim();
        txn.amount = amount;
      }
      editingTxn = null;
    } else {
      state.transactions.push({
        id: nextId('t'),
        date: data.date,
        type: data.type,
        category: data.type === 'income' ? 'income' : data.category,
        note: data.note.trim(),
        amount,
      });
    }
    rerender();
  } else if (kind === 'filter-transactions') {
    state.txFilter = { category: data.category ?? 'all', type: data.type ?? 'all', search: (data.search ?? '').trim() };
    rerender();
  } else if (kind === 'edit-budget') {
    const amount = Number(data.budget);
    if (Number.isFinite(amount) && amount >= 0) {
      state.budgets[data.category] = Math.round(amount * 100) / 100;
      rerender();
    }
  } else if (kind === 'add-to-goal') {
    const amount = moneyField(data.amount);
    const goal = state.goals.find((g) => g.id === data.id);
    if (amount && goal) {
      goal.saved = Math.round((goal.saved + amount) * 100) / 100;
      rerender();
    }
  } else if (kind === 'add-goal') {
    const target = moneyField(data.target);
    const saved = Number(data.saved);
    if (target && data.name?.trim() && Number.isFinite(saved) && saved >= 0) {
      state.goals.push({ id: nextId('g'), name: data.name.trim(), note: (data.note ?? '').trim(), target, saved: Math.round(saved * 100) / 100 });
      rerender();
    }
  } else if (kind === 'add-bill') {
    const amount = moneyField(data.amount);
    const day = Number(data.day);
    if (amount && data.name?.trim() && Number.isInteger(day) && day >= 1 && day <= 28) {
      state.bills.push({ id: nextId('b'), name: data.name.trim(), amount, day, note: (data.note ?? '').trim(), paidIn: [] });
      rerender();
    }
  }
});

document.addEventListener('click', (event) => {
  const button = event.target.closest('[data-action]');
  if (!button) return;
  const action = button.dataset.action;
  const id = button.dataset.id;

  if (action === 'delete-txn') {
    state.transactions = state.transactions.filter((t) => t.id !== id);
    if (editingTxn?.id === id) editingTxn = null;
    rerender();
  } else if (action === 'edit-txn') {
    editingTxn = state.transactions.find((t) => t.id === id) ?? null;
    render();
    document.querySelector('.form-card')?.scrollIntoView();
  } else if (action === 'cancel-edit') {
    editingTxn = null;
    render();
  } else if (action === 'clear-filters') {
    state.txFilter = { category: 'all', type: 'all', search: '' };
    rerender();
  } else if (action === 'delete-goal') {
    state.goals = state.goals.filter((g) => g.id !== id);
    rerender();
  } else if (action === 'toggle-bill') {
    const bill = state.bills.find((b) => b.id === id);
    if (bill) {
      bill.paidIn = bill.paidIn.includes(state.month)
        ? bill.paidIn.filter((m) => m !== state.month)
        : [...bill.paidIn, state.month];
      rerender();
    }
  } else if (action === 'reset-data') {
    if (window.confirm('Reset all data back to the Alvarez household demo figures? Your changes will be lost.')) {
      const month = state.month;
      state = seedState();
      state.month = month;
      editingTxn = null;
      rerender();
    }
  }
});

document.addEventListener('change', (event) => {
  const target = event.target;
  if (target instanceof HTMLSelectElement && target.dataset.change === 'month') {
    state.month = target.value;
    editingTxn = null;
    rerender();
  }
});

document.addEventListener('input', (event) => {
  if (event.target instanceof HTMLInputElement && ['calc-income', 'plan-target', 'plan-saved', 'plan-monthly', 'habit-weekly', 'habit-name'].includes(event.target.id)) {
    updateCalculators();
  }
});

window.addEventListener('hashchange', () => {
  editingTxn = null;
  render();
});

// Keep the footer honest: the month shown there always matches the page.
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = monthLabel(state.month);

render();
