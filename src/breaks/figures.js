import { oven, perLoaf } from "../hold/figures.js";

// The examples are in euros. They are separate from the monthly US data.
export function position({ cash = 20, loans = 100, deposits = 110, due = 30 } = {}) {
  const assets = cash + loans;
  return { cash, loans, assets, deposits, due, equity: assets - deposits, short: Math.max(0, due - cash) };
}

// US H.6, M2NS. December monthly averages in billions of US dollars.
// No seasonal adjustment. See vision/Rechenwege.xlsx for the calculation.
export const m2 = [15459.4, 19279.3, 21666.9, 21428.0, 20880.8, 21592.7, 22476.6];
export const change = (a, b) => 100 * (m2[b - 2019] / m2[a - 2019] - 1);

export const workshops = (first = 0, plentiful = false) => [0, 1].map((id) => {
  const budget = 100;
  const price = plentiful || id === first ? 100 : 125;
  return { id, budget, price, early: first === id, getsLathe: budget >= price, short: Math.max(0, price - budget) };
});

// Two counterfactuals have the same selling price. Only the original
// oven and the demand shock share the cost assumptions in the cashbook.
const old = perLoaf(oven.initial), lower = perLoaf(oven.improved);
const sale = (count, price) => ({ count, price, sales: count * price, basket: oven.purse / price });
export const days = {
  yesterday: sale(oven.initial, old),
  output: sale(oven.improved, lower),
  demand: sale(oven.initial, lower),
};

export function cashbook(day, { fixed = 750, due = 100 } = {}) {
  const available = day.sales - fixed;
  const left = available - due;
  return { ...day, fixed, due, available, surplus: Math.max(0, left), missing: Math.max(0, -left) };
}

// Each note is a promise of one gram, redeemed at face value in order.
export function vault(notes, requests = 0, grams = 10) {
  const paid = Math.min(requests, notes, grams);
  return { notes, grams, paid, left: grams - paid, open: notes - paid, refused: Math.min(notes, requests) - paid };
}
