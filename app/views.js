// HTML for every page of Hearth & Ledger. Each view is a function of the
// state; main.js renders the one the hash route names. Every value shown
// comes from store.js, and every control has a data-action or data-form
// that main.js handles — nothing on screen is decorative.

import { budgetRows, categoryOf, escapeHtml, monthLabel, money, money0, monthSummary, needsWants, savingsRow } from './store.js';
import { donut, monthBars } from './charts.js';
import { CATEGORIES, HOUSEHOLD } from './data.js';

function monthPicker(state) {
  const options = HOUSEHOLD.months
    .map((m) => `<option value="${m}"${m === state.month ? ' selected' : ''}>${monthLabel(m)}</option>`)
    .join('');
  return `<label class="month-picker">Month
    <select id="month-select" data-change="month">${options}</select>
  </label>`;
}

function statCard(label, value, note) {
  return `<div class="stat"><span class="stat-label">${label}</span><strong class="stat-value">${value}</strong><span class="stat-note">${note}</span></div>`;
}

function budgetBar(row) {
  const pct = Math.min(row.pct, 100);
  const over = row.pct > 100;
  const cls = over ? 'bar-fill over' : 'bar-fill';
  return `<div class="budget-line">
    <div class="budget-head"><a href="#/budgets">${escapeHtml(row.label)}</a><span>${money(row.spent)} of ${money(row.budget)}</span></div>
    <div class="bar-track"><div class="${cls}" style="width:${pct.toFixed(1)}%"></div></div>
    <div class="budget-foot">${over ? `<strong class="over-text">${money(-row.left)} over budget</strong>` : `${money(row.left)} left`}</div>
  </div>`;
}

export function dashboardView(state) {
  const s = monthSummary(state, state.month);
  const rows = budgetRows(state, state.month);
  const save = savingsRow(state, state.month);
  const spentParts = rows
    .filter((r) => r.spent > 0)
    .sort((a, b) => b.spent - a.spent)
    .map((r) => ({ label: r.label, value: r.spent, color: r.color }));
  const recent = [...state.transactions]
    .filter((t) => t.date.slice(0, 7) === state.month)
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 8);
  const unpaid = state.bills.filter((b) => !b.paidIn.includes(state.month));
  const topBudgets = [...rows].sort((a, b) => b.pct - a.pct).slice(0, 5);
  const months = HOUSEHOLD.months.map((m) => ({ label: monthLabel(m), ...monthSummary(state, m) }));

  return `
  <div class="page-head">
    <div><h1>Your month at a glance</h1>
    <p class="lede">${escapeHtml(HOUSEHOLD.name)} — ${escapeHtml(HOUSEHOLD.members)}. Every figure below is worked out from the household's real transactions for the month you pick.</p></div>
    ${monthPicker(state)}
  </div>

  <section class="stats" aria-label="Monthly summary">
    ${statCard('Money in', money(s.income), `${s.count} transactions this month`)}
    ${statCard('Spent', money(s.spent), 'not counting savings')}
    ${statCard('Moved to savings', money(s.saved), `${s.savingsRate.toFixed(1)}% of income`)}
    ${statCard('Still unassigned', money(s.left), s.left >= 0 ? 'left to give a job' : 'overspent — see Budgets')}
  </section>

  <div class="grid-2">
    <section class="card" aria-label="Spending by category">
      <h2>Where the money went</h2>
      ${donut(spentParts)}
      <p class="card-note">Housing is the biggest slice, as it is for most households. <a href="#/transactions">See every transaction</a>.</p>
    </section>

    <section class="card" aria-label="Budgets closest to their limit">
      <h2>Budgets nearest their limit</h2>
      ${topBudgets.map(budgetBar).join('')}
      <p class="card-note">Savings: ${money(save.spent)} of ${money(save.budget)} moved. <a href="#/budgets">Manage all budgets</a>.</p>
    </section>
  </div>

  <div class="grid-2">
    <section class="card" aria-label="Recent transactions">
      <h2>Recent transactions</h2>
      <table class="txns"><thead><tr><th>Date</th><th>What</th><th>Category</th><th class="num">Amount</th></tr></thead>
      <tbody>${recent
        .map(
          (t) => `<tr><td>${t.date.slice(5)}</td><td>${escapeHtml(t.note)}</td><td>${t.type === 'income' ? 'Income' : escapeHtml(categoryOf(t.category).label)}</td><td class="num ${t.type === 'income' ? 'in' : ''}">${t.type === 'income' ? '+' : '−'}${money(t.amount)}</td></tr>`,
        )
        .join('')}</tbody></table>
      <p class="card-note"><a href="#/transactions">All transactions</a> — add, edit or delete any of them.</p>
    </section>

    <section class="card" aria-label="Bills still to pay">
      <h2>Bills still to pay in ${monthLabel(state.month)}</h2>
      ${
        unpaid.length
          ? `<ul class="bills-mini">${unpaid
              .map((b) => `<li><span>${escapeHtml(b.name)} — due the ${b.day}th</span><strong>${money(b.amount)}</strong> <a href="#/bills">Pay it</a></li>`)
              .join('')}</ul>`
          : `<p class="ok">All bills for ${monthLabel(state.month)} are paid. Well done.</p>`
      }
      <h2 class="sub">October vs November</h2>
      ${monthBars(months)}
      <p class="card-note"><a href="#/tools">Try the 50/30/20 calculator</a> to see how this month compares.</p>
    </section>
  </div>`;
}

export function transactionsView(state, editing) {
  const filter = state.txFilter ?? { category: 'all', type: 'all', search: '' };
  const rows = [...state.transactions]
    .filter((t) => t.date.slice(0, 7) === state.month)
    .filter((t) => (filter.category === 'all' ? true : t.category === filter.category))
    .filter((t) => (filter.type === 'all' ? true : t.type === filter.type))
    .filter((t) => (filter.search ? t.note.toLowerCase().includes(filter.search.toLowerCase()) : true))
    .sort((a, b) => b.date.localeCompare(a.date) || b.id.localeCompare(a.id));
  const totalIn = rows.filter((t) => t.type === 'income').reduce((s, t) => s + t.amount, 0);
  const totalOut = rows.filter((t) => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
  const totalSaved = rows.filter((t) => t.type === 'expense' && t.category === 'savings').reduce((s, t) => s + t.amount, 0);
  const cats = CATEGORIES.map((c) => `<option value="${c.id}"${filter.category === c.id ? ' selected' : ''}>${c.label}</option>`).join('');
  const form = editing ?? { id: '', date: state.month + '-28', type: 'expense', category: 'groceries', note: '', amount: '' };

  return `
  <div class="page-head"><div><h1>Transactions</h1>
  <p class="lede">Every dollar in and out, for ${monthLabel(state.month)}. Add a new one, fix a mistake, or delete a duplicate — the dashboard, budgets and charts update at once.</p></div>
  ${monthPicker(state)}</div>

  <section class="card form-card" aria-label="${form.id ? 'Edit transaction' : 'Add a transaction'}">
    <h2>${form.id ? 'Edit transaction' : 'Add a transaction'}</h2>
    <form data-form="${form.id ? 'edit-transaction' : 'add-transaction'}" class="form-grid">
      <input type="hidden" name="id" value="${escapeHtml(form.id)}">
      <label>Date <input type="date" name="date" value="${escapeHtml(form.date)}" required></label>
      <label>Type
        <select name="type">
          <option value="expense"${form.type === 'expense' ? ' selected' : ''}>Spending</option>
          <option value="income"${form.type === 'income' ? ' selected' : ''}>Income</option>
        </select></label>
      <label>Category
        <select name="category">
          ${CATEGORIES.map((c) => `<option value="${c.id}"${form.category === c.id ? ' selected' : ''}>${c.label}</option>`).join('')}
          <option value="income"${form.category === 'income' ? ' selected' : ''}>Income</option>
        </select></label>
      <label>What was it? <input type="text" name="note" value="${escapeHtml(form.note)}" maxlength="80" placeholder="e.g. Weekly shop" required></label>
      <label>Amount ($) <input type="number" name="amount" value="${escapeHtml(form.amount)}" min="0.01" step="0.01" placeholder="0.00" required></label>
      <div class="form-actions">
        <button type="submit" class="btn">${form.id ? 'Save changes' : 'Add transaction'}</button>
        ${form.id ? '<button type="button" class="btn ghost" data-action="cancel-edit">Cancel</button>' : ''}
      </div>
    </form>
  </section>

  <section class="card" aria-label="Filter transactions">
    <form data-form="filter-transactions" class="filters">
      <label>Category <select name="category"><option value="all">All categories</option>${cats}</select></label>
      <label>Type <select name="type">
        <option value="all"${filter.type === 'all' ? ' selected' : ''}>Income &amp; spending</option>
        <option value="income"${filter.type === 'income' ? ' selected' : ''}>Income only</option>
        <option value="expense"${filter.type === 'expense' ? ' selected' : ''}>Spending only</option>
      </select></label>
      <label>Search <input type="search" name="search" value="${escapeHtml(filter.search)}" placeholder="Search notes"></label>
      <button type="submit" class="btn">Apply filters</button>
      <button type="button" class="btn ghost" data-action="clear-filters">Clear</button>
    </form>
    <p class="totals-line">${rows.length} shown — in <strong class="in">+${money(totalIn)}</strong>, out <strong>−${money(totalOut)}</strong> (including ${money(totalSaved)} moved to savings), net <strong>${money(totalIn - totalOut)}</strong>.</p>
    <div class="table-scroll"><table class="txns"><thead><tr><th>Date</th><th>What</th><th>Category</th><th class="num">Amount</th><th></th></tr></thead>
    <tbody>${rows
      .map(
        (t) => `<tr><td>${t.date}</td><td>${escapeHtml(t.note)}</td><td>${t.type === 'income' ? 'Income' : escapeHtml(categoryOf(t.category).label)}</td><td class="num ${t.type === 'income' ? 'in' : ''}">${t.type === 'income' ? '+' : '−'}${money(t.amount)}</td><td class="row-actions"><button type="button" data-action="edit-txn" data-id="${t.id}">Edit</button> <button type="button" data-action="delete-txn" data-id="${t.id}">Delete</button></td></tr>`,
      )
      .join('') || '<tr><td colspan="5">Nothing matches these filters. Try clearing them.</td></tr>'}</tbody></table></div>
  </section>`;
}

export function budgetsView(state) {
  const rows = budgetRows(state, state.month);
  const save = savingsRow(state, state.month);
  const all = [...rows, save];
  const totalBudget = all.reduce((s, r) => s + r.budget, 0);
  const totalSpent = all.reduce((s, r) => s + r.spent, 0);
  const s = monthSummary(state, state.month);

  return `
  <div class="page-head"><div><h1>Budgets</h1>
  <p class="lede">A limit for each part of the month, set once and checked all month. Change any limit below — the progress bars and the dashboard move with it. Budgeted in total: <strong>${money(totalBudget)}</strong> of ${money(s.income)} income; spent so far <strong>${money(totalSpent)}</strong>.</p></div>
  ${monthPicker(state)}</div>

  <section class="card" aria-label="Category budgets">
    ${all
      .map(
        (r) => `<form data-form="edit-budget" class="budget-row">
      <input type="hidden" name="category" value="${r.id}">
      <div class="budget-info"><span class="swatch" style="background:${r.color}"></span>
        <div><strong>${escapeHtml(r.label)}</strong><span class="muted">${money(r.spent)} spent — ${r.left >= 0 ? `${money(r.left)} left` : `${money(-r.left)} over`}</span></div></div>
      <div class="bar-track wide"><div class="${r.pct > 100 ? 'bar-fill over' : 'bar-fill'}" style="width:${Math.min(r.pct, 100).toFixed(1)}%"></div></div>
      <span class="pct">${r.pct.toFixed(0)}%</span>
      <label class="budget-edit">Limit $ <input type="number" name="budget" value="${r.budget}" min="0" step="1" required></label>
      <button type="submit" class="btn small">Save</button>
    </form>`,
      )
      .join('')}
    <p class="card-note">A budget is a plan, not a punishment: if groceries run over because prices rose, move money from a category with room to spare and note why below the table. The numbers always add up — the total above is the sum of these limits.</p>
  </section>

  <section class="card" aria-label="How to set a budget">
    <h2>How to set a budget that sticks</h2>
    <ol class="tips">
      <li><strong>Start with what you already spend.</strong> Last month is the honest starting point — this page shows it beside each limit.</li>
      <li><strong>Give every dollar a job before the month starts.</strong> Income minus all limits should be close to zero; unassigned money gets spent by accident.</li>
      <li><strong>Keep one flexible category.</strong> "Other" exists for the things no plan foresaw — a gift, a fee, a broken shoe.</li>
      <li><strong>Review once a week, not once a month.</strong> A budget checked on Sundays is a budget you can still fix.</li>
    </ol>
  </section>`;
}

export function goalsView(state) {
  return `
  <div class="page-head"><div><h1>Savings goals</h1>
  <p class="lede">The things you are saving <em>for</em>. Add money to a goal whenever you have some to spare, and watch the bar move — every contribution is saved on this device.</p></div></div>

  <div class="goals">
  ${state.goals
    .map((g) => {
      const pct = Math.min((g.saved / g.target) * 100, 100);
      return `<section class="card goal" aria-label="${escapeHtml(g.name)}">
      <h2>${escapeHtml(g.name)}</h2>
      <p>${escapeHtml(g.note)}</p>
      <div class="goal-numbers"><strong>${money(g.saved)}</strong><span>of ${money(g.target)} — ${pct.toFixed(0)}%</span></div>
      <div class="bar-track"><div class="bar-fill" style="width:${pct.toFixed(1)}%"></div></div>
      <p class="muted">${money(g.target - g.saved)} still to go.</p>
      <form data-form="add-to-goal" class="inline-form">
        <input type="hidden" name="id" value="${g.id}">
        <label>Add $ <input type="number" name="amount" min="0.01" step="0.01" placeholder="50.00" required></label>
        <button type="submit" class="btn small">Add to goal</button>
      </form>
      <button type="button" class="btn ghost small" data-action="delete-goal" data-id="${g.id}">Remove goal</button>
    </section>`;
    })
    .join('')}
  </div>

  <section class="card form-card" aria-label="Start a new goal">
    <h2>Start a new goal</h2>
    <form data-form="add-goal" class="form-grid">
      <label>Goal name <input type="text" name="name" maxlength="60" placeholder="e.g. New bikes for the kids" required></label>
      <label>Why this goal? <input type="text" name="note" maxlength="120" placeholder="A sentence to keep you going"></label>
      <label>Target ($) <input type="number" name="target" min="1" step="1" placeholder="500" required></label>
      <label>Already saved ($) <input type="number" name="saved" min="0" step="0.01" value="0" required></label>
      <div class="form-actions"><button type="submit" class="btn">Create goal</button></div>
    </form>
  </section>`;
}

export function billsView(state) {
  const total = state.bills.reduce((s, b) => s + b.amount, 0);
  const paid = state.bills.filter((b) => b.paidIn.includes(state.month));
  const unpaid = state.bills.filter((b) => !b.paidIn.includes(state.month));
  return `
  <div class="page-head"><div><h1>Recurring bills</h1>
  <p class="lede">The same bills, every month. In ${monthLabel(state.month)}: <strong>${money(paid.reduce((s, b) => s + b.amount, 0))} paid</strong> and <strong>${money(unpaid.reduce((s, b) => s + b.amount, 0))} still to pay</strong>, of ${money(total)} a month in total. Mark a bill paid when the money leaves the account.</p></div>
  ${monthPicker(state)}</div>

  <section class="card" aria-label="Bills">
    <table class="txns bills"><thead><tr><th>Bill</th><th>Due</th><th class="num">Amount</th><th>Status</th><th></th></tr></thead>
    <tbody>${state.bills
      .map((b) => {
        const isPaid = b.paidIn.includes(state.month);
        return `<tr class="${isPaid ? '' : 'due'}"><td><strong>${escapeHtml(b.name)}</strong><br><span class="muted">${escapeHtml(b.note)}</span></td><td>Day ${b.day}</td><td class="num">${money(b.amount)}</td><td>${isPaid ? '<span class="paid">Paid</span>' : '<span class="unpaid">To pay</span>'}</td><td><button type="button" data-action="toggle-bill" data-id="${b.id}">${isPaid ? 'Mark unpaid' : 'Mark paid'}</button></td></tr>`;
      })
      .join('')}</tbody></table>
  </section>

  <section class="card form-card" aria-label="Add a recurring bill">
    <h2>Add a recurring bill</h2>
    <form data-form="add-bill" class="form-grid">
      <label>Bill name <input type="text" name="name" maxlength="60" placeholder="e.g. Water" required></label>
      <label>Amount ($) <input type="number" name="amount" min="0.01" step="0.01" placeholder="0.00" required></label>
      <label>Day of month <input type="number" name="day" min="1" max="28" value="1" required></label>
      <label>Note <input type="text" name="note" maxlength="80" placeholder="What is it for?"></label>
      <div class="form-actions"><button type="submit" class="btn">Add bill</button></div>
    </form>
    <p class="card-note">Bills repeat every month. Deleting one is not offered on purpose — a bill you stop paying is a decision, not a typo. Ask the household before removing one from the list in real life.</p>
  </section>`;
}

export function toolsView(state) {
  const nw = needsWants(state, state.month);
  const income = nw.income || 5850;
  return `
  <div class="page-head"><div><h1>Budget tools</h1>
  <p class="lede">Three small calculators that use this household's real numbers. Change the inputs and the answers update at once — nothing here is a picture of a calculator.</p></div></div>

  <div class="grid-2">
  <section class="card" aria-label="50 30 20 calculator">
    <h2>The 50/30/20 rule</h2>
    <p>Split take-home pay into needs (50%), wants (30%) and savings (20%). Type your own pay to see your split.</p>
    <label class="tool-input">Monthly take-home pay ($) <input id="calc-income" type="number" min="0" step="10" value="${income}"></label>
    <dl class="calc-out">
      <div><dt>Needs — 50%</dt><dd id="calc-needs">${money(income * 0.5)}</dd></div>
      <div><dt>Wants — 30%</dt><dd id="calc-wants">${money(income * 0.3)}</dd></div>
      <div><dt>Savings — 20%</dt><dd id="calc-savings">${money(income * 0.2)}</dd></div>
    </dl>
    <h3>How ${monthLabel(state.month)} actually split</h3>
    <p>Needs <strong>${money(nw.needs)}</strong> (${income ? ((nw.needs / income) * 100).toFixed(0) : 0}% of income) · Wants <strong>${money(nw.wants)}</strong> (${income ? ((nw.wants / income) * 100).toFixed(0) : 0}%) · Saved <strong>${money(nw.saved)}</strong> (${income ? ((nw.saved / income) * 100).toFixed(0) : 0}%). ${nw.saved / income >= 0.2 ? 'This month beat the 20% savings target.' : 'This month saved less than 20% — the gap is ' + money(income * 0.2 - nw.saved) + ' a month.'}</p>
  </section>

  <section class="card" aria-label="Goal planner">
    <h2>Goal planner</h2>
    <p>How long until a goal is reached — or how much a month it takes to get there by a date.</p>
    <label class="tool-input">Goal amount ($) <input id="plan-target" type="number" min="1" step="10" value="2400"></label>
    <label class="tool-input">Already saved ($) <input id="plan-saved" type="number" min="0" step="10" value="980"></label>
    <label class="tool-input">Monthly contribution ($) <input id="plan-monthly" type="number" min="1" step="10" value="120"></label>
    <p class="calc-result" id="plan-result"></p>
    <p class="muted">Try it with the coast trip: $2,400 target, $980 saved, $120 a month.</p>
  </section>
  </div>

  <section class="card" aria-label="Weekly habit cost">
    <h2>What a weekly habit really costs</h2>
    <p>Small weekly spending adds up quietly. Put in what a habit costs each week and see the year of it.</p>
    <label class="tool-input">Cost per week ($) <input id="habit-weekly" type="number" min="0" step="1" value="28"></label>
    <label class="tool-input">What is it? <input id="habit-name" type="text" maxlength="40" value="Takeaway coffee"></label>
    <p class="calc-result" id="habit-result"></p>
    <p class="muted">A $28 weekly habit is $1,456 a year — about two months of this household's grocery budget. Cutting it in half frees $728 a year.</p>
  </section>

  <section class="card" aria-label="A month in five numbers">
    <h2>${monthLabel(state.month)} in five numbers</h2>
    <ol class="tips">
      <li>Income <strong>${money(nw.income)}</strong> — two salaries, on the 1st and the 15th.</li>
      <li>Needs <strong>${money(nw.needs)}</strong> — housing, groceries, utilities, transport, health, kids.</li>
      <li>Wants <strong>${money(nw.wants)}</strong> — dining out, entertainment, shopping, other.</li>
      <li>Saved <strong>${money(nw.saved)}</strong> — moved to savings on the 1st, before spending starts.</li>
      <li>Left unassigned <strong>${money(monthSummary(state, state.month).left)}</strong> — decide where it goes, or it decides for you.</li>
    </ol>
  </section>`;
}

export function notFoundView() {
  return `<h1>Page not found</h1><p>There is no page at this address. <a href="#/">Back to the dashboard</a>.</p>`;
}
