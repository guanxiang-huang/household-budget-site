# Dossier — Hearth & Ledger

Household budget site for make.fun bounty
`best-household-budget-site-20261126-1457` ($50, 10 places, ends
2026-11-29 14:57 UTC). Original design, text and data; no copied brand,
text or images. Static files under `app/`, no build step, no network
request; works on desktop Chrome and on a phone.

## The household

The Alvarez household: Mara (school office) and Tomás (warehouse) and
two children. Take-home pay $5,850 a month ($3,900 on the 1st,
$1,950 on the 15th). Seed data covers October and November 2026:
55 transactions, 11 budget categories, 3 savings goals, 9 recurring
bills. All figures are invented for this demo household.

## Pages and tools

### Dashboard (`#/`)
- Four summary cards for the chosen month: money in, spent (not
  counting savings), moved to savings with savings rate, still
  unassigned. November 2026: $5,850.00 / $3,494.87 / $700.00 (12.0%) /
  $1,655.13.
- "Where the money went": inline-SVG donut of spending by category
  with a legend (housing $1,850, groceries $509, utilities $301,
  transport $226, kids & school $158, dining out $127, shopping $113,
  health $110, smaller items $101).
- "Budgets nearest their limit": the five categories closest to (or
  over) their limit, with progress bars. Utilities is over budget
  ($300.55 of $240.00, 125%); housing is exactly at its limit.
- Recent transactions (latest 8) and bills still to pay in the month
  (car insurance $112, due the 28th).
- October vs November bars (income, spent, saved per month).
- Month picker switches the whole page between October and November
  2026.

### Transactions (`#/transactions`)
- Add a transaction (date, spending/income, category, note, amount);
  edit any row (form prefills); delete any row. Dashboard, budgets and
  charts update immediately; everything persists in localStorage.
- Filters: category, income/spending, free-text search, with a totals
  line — in, out (stating how much of it was moved to savings), net.
  A "Reset demo data" button in the footer restores the seed figures.

### Budgets (`#/budgets`)
- One row per category plus savings: spent so far, limit (editable
  inline, saved on "Save"), progress bar and percentage. Total
  budgeted $4,750.00 of $5,850.00 income; spent so far $4,194.87
  (including the $700.00 savings transfer).
- Four plain-language tips for setting a budget that sticks.

### Goals (`#/goals`)
- Emergency fund $4,250 of $6,000 (71%), family trip to the coast
  $980 of $2,400 (41%), new washing machine $410 of $650 (63%).
- Add money to any goal, create a new goal (name, reason, target,
  already saved), remove a goal.

### Bills (`#/bills`)
- Nine recurring bills: rent $1,850 (1st), internet $59 (5th),
  streaming $15.99 (8th), electricity $86.40 (9th), gym $29 (12th),
  water $42.15 (15th), phone $65 (20th), home insurance $48 (25th),
  car insurance $112 (28th). Paid / to-pay status per month, mark
  paid or unpaid with one click, add a new recurring bill.

### Tools (`#/tools`)
- 50/30/20 calculator: type take-home pay, see needs/wants/savings
  split; beside it, how November actually split (needs $3,153.14,
  54%; wants $341.73, 6%; saved $700.00, 12%) and the gap to the 20%
  savings target ($470.00 a month).
- Goal planner: target, already saved, monthly contribution →
  months to reach it and the month it finishes (e.g. $2,400 target,
  $980 saved, $120 a month → about 12 months, done around November
  2027).
- Weekly habit cost: cost per week → per year and per average month
  (e.g. $28/week of takeaway coffee = $1,456.00 a year).

## How the numbers stay honest

`app/store.js` computes every figure from the transaction list:
income, spent (excluding the savings category), saved (the savings
category), left over, per-category spend, budget percentages,
needs/wants split. No figure is typed in twice. The totals line on
the Transactions page says out loud that its "out" figure includes
the savings transfer, so it can never look inconsistent with the
dashboard's "spent" figure.

## Screenshots

1. `1-dashboard.jpg` — dashboard, desktop 1280×800 (cover).
2. `2-transactions.jpg` — transactions with the add form, filters and
   totals, desktop 1280×800.
3. `3-budgets.jpg` — budgets with progress bars and editable limits,
   desktop 1280×800.
4. `4-dashboard-phone.jpg` — dashboard, phone 390×844.

All four are real renders of this code in headless Chromium, unedited,
each under the 256 KiB cap.
