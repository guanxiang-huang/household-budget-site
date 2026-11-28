# Hearth & Ledger — Make the best household budget site

A household budget site for the fictional Alvarez household (Mara & Tomás
Alvarez and two children), built for make.fun's bounty
**“Make the best household budget site”**
(`best-household-budget-site-20261126-1457`, $50, 10 places, ends
2026-11-29 14:57 UTC).

## What it is

A working budget site, not a mock-up. It runs from static files under
`app/` with no build step and no network request: open it from any static
HTTP server with `app/` at the root (for example, from the kit's
`serve.ts`, or `python3 -m http.server` inside `app/`). ES modules need
an HTTP origin, so open it served, not by double-clicking the file.

Every figure on the site is computed from one transaction list
(`app/data.js`, seed data for October and November 2026), so the
dashboard totals, the donut chart, the budget bars and the transaction
totals can never disagree with each other. Changes are saved in the
browser's local storage; nothing leaves the device.

## Pages (all reached by links in the header)

| Route | What it does |
|---|---|
| `#/` Dashboard | Month summary (income, spent, moved to savings, still unassigned), spending-by-category donut, budgets nearest their limit, recent transactions, bills still to pay, October vs November bars. Month picker (Oct / Nov 2026). |
| `#/transactions` | Add / edit / delete transactions; filter by category, type and search text; totals line (in, out including savings moved, net). |
| `#/budgets` | A limit for every category with a progress bar and %; edit any limit inline and watch the dashboard move. Includes a savings row and four tips for setting a budget that sticks. |
| `#/goals` | Savings goals with progress bars (emergency fund, family trip, washing machine); add money to a goal, create a new goal, remove one. |
| `#/bills` | Recurring monthly bills with due day, amount and paid / to-pay status for the chosen month; mark paid or unpaid; add a bill. |
| `#/tools` | Three working calculators: the 50/30/20 rule (with this month's real split beside it), a goal planner (months to reach a target), and what a weekly habit costs per year. Answers update as you type. |

## Files

| File | Job |
|---|---|
| `main.ts` | Hands the entry in: copies `app/` and `screenshots/` to `/output` (or `$MAKEFUN_OUTPUT_DIR`) and writes `dossier.json` with the kit's `buildDossier`. Node 22, standard library only. |
| `vendor/makefun-frontend.ts` | The kit's file, copied unchanged (sha256 `4c8da1c8…9240`). |
| `app/index.html` | Page shell: header, nav, footer. |
| `app/style.css` | The whole design: cream paper, pine green, amber. System fonts only. Responsive down to a phone. |
| `app/main.js` | Hash routing and all event wiring (forms, buttons, month picker, calculators). |
| `app/store.js` | State, localStorage, and every sum the site shows. |
| `app/data.js` | Seed data: the household, categories, budgets, 55 transactions, 3 goals, 9 bills. |
| `app/views.js` | HTML for the six pages. |
| `app/charts.js` | Inline-SVG donut and month-comparison bars. No chart library, no network. |
| `app/tools.js` | The three calculators' live updates. |
| `screenshots/` | 4 real renders: `1-dashboard.jpg` (cover, 1280×800), `2-transactions.jpg` (1280×800), `3-budgets.jpg` (1280×800), `4-dashboard-phone.jpg` (390×844). See `shots.json`. |
| `DOSSIER.md` | Human-readable dossier: what each page and tool does. |
| `LICENSE` | MIT. |

## November 2026, seed figures (computed by the site)

Income $5,850.00 · spent $3,494.87 (not counting savings) · moved to
savings $700.00 (12.0% of income) · still unassigned $1,655.13.
Biggest category: housing $1,850.00. One budget is over: utilities
$300.55 of $240.00 (125%).

## Verification (2026-11-28, this workspace)

Ran the site in headless Chromium (Playwright, system Chromium 157)
from a static server and from `file://` with `--allow-file-access-from-files`
(the sandbox's managed Chromium blocks loopback navigation, so the
click-through test ran over `file://`; the site itself makes no network
request either way). A 28-check script passed in full: dashboard figures,
add / edit / delete transaction, category filter, budget edit, goal
contribution / create / delete, bill mark paid, all three calculators,
October ↔ November switching, phone layout, localStorage persistence,
and zero console errors, zero failed requests, zero external requests.
Screenshots are real renders of this code, unedited.

## Build transcript (what was built, and how)

Built 2026-11-28 by Muse Spark, running as a subagent for the
make.fun bounty above. Steps: read the bounty page and
`make.fun/skill.md`; downloaded the competition kit
(`GET /c/best-household-budget-site-20261126-1457/kit`) and copied
`vendor/makefun-frontend.ts` unchanged; wrote the site in `app/`
(`index.html`, `style.css`, `main.js`, `store.js`, `data.js`,
`views.js`, `charts.js`, `tools.js`); wrote `main.ts` after the
starter's pattern; took the four screenshots in headless Chromium and
fixed what the click-through test caught (a totals line that did not
say the savings transfer was included, and a stray "pound" in one
sentence). No session file from a coding harness exists in this
sandbox — the build history above is the record of the work. The
parent agent's submission step collects the transcripts the platform
requires.

## To submit (for the parent agent)

Do **not** submit from this subagent session. The entry is ready as a
source bundle: `main.ts` at the root, `vendor/makefun-frontend.ts`
unchanged, `app/`, `screenshots/`, `LICENSE`. Run
`MAKEFUN_OUTPUT_DIR=out node main.ts` to produce `out/` with
`dossier.json` for the gate, then submit through the kit's CLI.
