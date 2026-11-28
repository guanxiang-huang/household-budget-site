// Seed data for the Alvarez household, November and October 2026.
// Every figure on the site is computed from these rows (see store.js), so the
// totals, charts and budget bars always agree with the transaction list.
// All people, amounts and dates are invented for this demo household.

export const HOUSEHOLD = {
  name: 'The Alvarez household',
  members: 'Mara & Tomás Alvarez, and two children',
  currency: 'USD',
  months: ['2026-10', '2026-11'],
  currentMonth: '2026-11',
};

export const CATEGORIES = [
  { id: 'housing', label: 'Housing', color: '#1e4d3b' },
  { id: 'groceries', label: 'Groceries', color: '#2e7d5b' },
  { id: 'utilities', label: 'Utilities', color: '#3f8f6b' },
  { id: 'transport', label: 'Transport', color: '#b7791f' },
  { id: 'dining', label: 'Dining out', color: '#c05621' },
  { id: 'entertainment', label: 'Entertainment', color: '#7c5cbf' },
  { id: 'health', label: 'Health', color: '#2b6cb0' },
  { id: 'kids', label: 'Kids & school', color: '#d6336c' },
  { id: 'shopping', label: 'Shopping', color: '#718096' },
  { id: 'other', label: 'Other', color: '#a0aec0' },
  { id: 'savings', label: 'Savings', color: '#e8a13a' },
];

// Monthly budget limits per category. Income is recorded as transactions too.
export const BUDGETS = {
  housing: 1850,
  groceries: 620,
  utilities: 240,
  transport: 310,
  dining: 180,
  entertainment: 120,
  health: 150,
  kids: 260,
  shopping: 200,
  other: 120,
  savings: 700,
};

// type: 'income' | 'expense'. Savings transfers are expenses in the
// 'savings' category: money moved out of the spending account.
export const TRANSACTIONS = [
  // ---- November 2026 ----
  { id: 't-nov-01', date: '2026-11-01', type: 'income', category: 'income', note: 'Salary — Mara (school office)', amount: 3900 },
  { id: 't-nov-02', date: '2026-11-01', type: 'expense', category: 'housing', note: 'Rent — November', amount: 1850 },
  { id: 't-nov-03', date: '2026-11-01', type: 'expense', category: 'savings', note: 'Transfer to emergency fund', amount: 700 },
  { id: 't-nov-04', date: '2026-11-02', type: 'expense', category: 'transport', note: 'Bus passes (2)', amount: 78 },
  { id: 't-nov-05', date: '2026-11-03', type: 'expense', category: 'groceries', note: 'Weekly shop — Green Market', amount: 142.6 },
  { id: 't-nov-06', date: '2026-11-03', type: 'expense', category: 'kids', note: 'School lunches — November', amount: 45 },
  { id: 't-nov-07', date: '2026-11-04', type: 'expense', category: 'transport', note: 'Fuel — Route 9 station', amount: 48.2 },
  { id: 't-nov-08', date: '2026-11-05', type: 'expense', category: 'utilities', note: 'Internet — November', amount: 59 },
  { id: 't-nov-09', date: '2026-11-06', type: 'expense', category: 'dining', note: 'Pizza night with the kids', amount: 34.5 },
  { id: 't-nov-10', date: '2026-11-07', type: 'expense', category: 'groceries', note: 'Weekly shop — Green Market', amount: 96.4 },
  { id: 't-nov-11', date: '2026-11-08', type: 'expense', category: 'entertainment', note: 'Streaming subscription', amount: 15.99 },
  { id: 't-nov-12', date: '2026-11-09', type: 'expense', category: 'utilities', note: 'Electricity — October usage', amount: 86.4 },
  { id: 't-nov-13', date: '2026-11-10', type: 'expense', category: 'health', note: 'Pharmacy — cold medicine', amount: 24.6 },
  { id: 't-nov-14', date: '2026-11-11', type: 'expense', category: 'kids', note: 'After-school art club', amount: 60 },
  { id: 't-nov-15', date: '2026-11-12', type: 'expense', category: 'groceries', note: 'Weekly shop — Green Market', amount: 118.25 },
  { id: 't-nov-16', date: '2026-11-13', type: 'expense', category: 'dining', note: 'Lunch out — Tomás and Mara', amount: 28.75 },
  { id: 't-nov-17', date: '2026-11-14', type: 'expense', category: 'transport', note: 'Fuel — Route 9 station', amount: 45.6 },
  { id: 't-nov-18', date: '2026-11-15', type: 'income', category: 'income', note: 'Salary — Tomás (warehouse)', amount: 1950 },
  { id: 't-nov-19', date: '2026-11-15', type: 'expense', category: 'utilities', note: 'Water bill', amount: 42.15 },
  { id: 't-nov-20', date: '2026-11-15', type: 'expense', category: 'entertainment', note: 'Cinema — family film', amount: 32 },
  { id: 't-nov-21', date: '2026-11-16', type: 'expense', category: 'transport', note: 'Parking — town centre', amount: 12 },
  { id: 't-nov-22', date: '2026-11-17', type: 'expense', category: 'shopping', note: 'Cleaning supplies and light bulbs', amount: 38.4 },
  { id: 't-nov-23', date: '2026-11-18', type: 'expense', category: 'groceries', note: 'Weekly shop — Green Market', amount: 87.9 },
  { id: 't-nov-24', date: '2026-11-19', type: 'expense', category: 'health', note: 'Dentist check-up — Mara', amount: 85 },
  { id: 't-nov-25', date: '2026-11-20', type: 'expense', category: 'utilities', note: 'Phone plan — two lines', amount: 65 },
  { id: 't-nov-26', date: '2026-11-21', type: 'expense', category: 'dining', note: 'Takeaway — Saturday', amount: 41.2 },
  { id: 't-nov-27', date: '2026-11-22', type: 'expense', category: 'transport', note: 'Fuel — Route 9 station', amount: 41.75 },
  { id: 't-nov-28', date: '2026-11-23', type: 'expense', category: 'entertainment', note: 'Paperback books (2)', amount: 18.5 },
  { id: 't-nov-29', date: '2026-11-24', type: 'expense', category: 'groceries', note: 'Weekly shop — Green Market', amount: 64.3 },
  { id: 't-nov-30', date: '2026-11-25', type: 'expense', category: 'kids', note: 'Winter shoes — Leo', amount: 52.99 },
  { id: 't-nov-31', date: '2026-11-25', type: 'expense', category: 'utilities', note: 'Home insurance — monthly', amount: 48 },
  { id: 't-nov-32', date: '2026-11-26', type: 'expense', category: 'shopping', note: 'Winter coats — end-of-season sale', amount: 74.99 },
  { id: 't-nov-33', date: '2026-11-27', type: 'expense', category: 'dining', note: 'Café — Friday treat', amount: 22.4 },
  { id: 't-nov-34', date: '2026-11-28', type: 'expense', category: 'other', note: 'Birthday gift — Grandma', amount: 30 },
  { id: 't-nov-35', date: '2026-11-28', type: 'expense', category: 'other', note: 'Bank account fee', amount: 5 },
  // ---- October 2026 ----
  { id: 't-oct-01', date: '2026-10-01', type: 'income', category: 'income', note: 'Salary — Mara (school office)', amount: 3900 },
  { id: 't-oct-02', date: '2026-10-01', type: 'expense', category: 'housing', note: 'Rent — October', amount: 1850 },
  { id: 't-oct-03', date: '2026-10-01', type: 'expense', category: 'savings', note: 'Transfer to emergency fund', amount: 700 },
  { id: 't-oct-04', date: '2026-10-03', type: 'expense', category: 'groceries', note: 'Weekly shop — Green Market', amount: 128.5 },
  { id: 't-oct-05', date: '2026-10-05', type: 'expense', category: 'utilities', note: 'Internet — October', amount: 59 },
  { id: 't-oct-06', date: '2026-10-07', type: 'expense', category: 'transport', note: 'Fuel — Route 9 station', amount: 52.3 },
  { id: 't-oct-07', date: '2026-10-10', type: 'expense', category: 'groceries', note: 'Weekly shop — Green Market', amount: 104.75 },
  { id: 't-oct-08', date: '2026-10-12', type: 'expense', category: 'dining', note: 'Birthday dinner out', amount: 58.4 },
  { id: 't-oct-09', date: '2026-10-14', type: 'expense', category: 'health', note: 'Eye test — Tomás', amount: 40 },
  { id: 't-oct-10', date: '2026-10-15', type: 'income', category: 'income', note: 'Salary — Tomás (warehouse)', amount: 1950 },
  { id: 't-oct-11', date: '2026-10-16', type: 'expense', category: 'kids', note: 'School trip — science museum', amount: 64 },
  { id: 't-oct-12', date: '2026-10-17', type: 'expense', category: 'groceries', note: 'Weekly shop — Green Market', amount: 96.2 },
  { id: 't-oct-13', date: '2026-10-19', type: 'expense', category: 'utilities', note: 'Electricity — September usage', amount: 79.8 },
  { id: 't-oct-14', date: '2026-10-21', type: 'expense', category: 'transport', note: 'Bus passes (2)', amount: 78 },
  { id: 't-oct-15', date: '2026-10-24', type: 'expense', category: 'groceries', note: 'Weekly shop — Green Market', amount: 112.4 },
  { id: 't-oct-16', date: '2026-10-26', type: 'expense', category: 'shopping', note: 'New school backpacks', amount: 86.5 },
  { id: 't-oct-17', date: '2026-10-27', type: 'expense', category: 'entertainment', note: 'Streaming subscription', amount: 15.99 },
  { id: 't-oct-18', date: '2026-10-28', type: 'expense', category: 'dining', note: 'Takeaway — Saturday', amount: 38.9 },
  { id: 't-oct-19', date: '2026-10-30', type: 'expense', category: 'kids', note: 'Football boots — Mia', amount: 71.5 },
  { id: 't-oct-20', date: '2026-10-31', type: 'expense', category: 'other', note: 'Halloween pumpkins and sweets', amount: 22.5 },
];

export const GOALS = [
  { id: 'g-emergency', name: 'Emergency fund', note: 'Three months of essential bills, for a broken boiler or a lost shift.', target: 6000, saved: 4250 },
  { id: 'g-trip', name: 'Family trip to the coast', note: 'A week by the sea next summer — train tickets, a cottage, and ice cream.', target: 2400, saved: 980 },
  { id: 'g-washer', name: 'New washing machine', note: 'The old one leaks. A quiet, energy-saving replacement.', target: 650, saved: 410 },
];

// Recurring bills. `day` is the day of the month it is due; `paidIn` lists
// the months (YYYY-MM) it has already been paid for.
export const BILLS = [
  { id: 'b-rent', name: 'Rent', amount: 1850, day: 1, note: 'Paid by standing order', paidIn: ['2026-10', '2026-11'] },
  { id: 'b-internet', name: 'Internet', amount: 59, day: 5, note: 'Fibre broadband', paidIn: ['2026-10', '2026-11'] },
  { id: 'b-streaming', name: 'Streaming', amount: 15.99, day: 8, note: 'Family plan', paidIn: ['2026-10', '2026-11'] },
  { id: 'b-electric', name: 'Electricity', amount: 86.4, day: 9, note: 'Varies with use; shown is November', paidIn: ['2026-10', '2026-11'] },
  { id: 'b-gym', name: 'Gym — Mara', amount: 29, day: 12, note: 'Monthly membership', paidIn: ['2026-10', '2026-11'] },
  { id: 'b-water', name: 'Water', amount: 42.15, day: 15, note: 'Quarterly meter, split monthly', paidIn: ['2026-10', '2026-11'] },
  { id: 'b-phone', name: 'Phone plan — two lines', amount: 65, day: 20, note: 'Mara and Tomás', paidIn: ['2026-10', '2026-11'] },
  { id: 'b-insurance', name: 'Home insurance', amount: 48, day: 25, note: 'Contents and building', paidIn: ['2026-10', '2026-11'] },
  { id: 'b-car', name: 'Car insurance', amount: 112, day: 28, note: 'Due today — pay before the 28th', paidIn: ['2026-10'] },
];
