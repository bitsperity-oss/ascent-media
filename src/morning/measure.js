// The same plane, the same person and the amount Ida can put towards
// the purchase for each paid hour. All prices here belong to the story.
export function hours(price, wage, savings = 0) {
  const net = savings - price;
  return { price, wage, savings, net, minutes: Math.round(Math.max(0, -net) * 60 / wage) };
}

const first = hours(100, 20);
const dearer = hours(125, first.wage);
const raise = hours(dearer.price, 25);
export const tools = { first, dearer, raise };

export function purchase(value, wage = first.wage) {
  const result = hours(dearer.price, wage, value);
  return {
    ...result,
    initial: first.price,
    short: Math.max(0, -result.net),
    left: Math.max(0, result.net),
  };
}

// The two alternatives start with one and the same five hours of work.
// Today's bitcoin amount is its euro value after costs in this example.
export const euros = purchase(first.price);
export const bitcoin = purchase(150);
export const saved = euros.minutes - bitcoin.minutes;
export const dialMinutes = 90;

// A separate, historical USD comparison for the reader. Bitstamp daily
// closes, December CPI-U (all items, unadjusted). Keep it out of the model.
export const decade = {
  start: { day: "2015-12-31", usd: 430.89, cpi: 236.525 },
  end: { day: "2025-12-31", usd: 87496, cpi: 324.054 },
};
export function baskets({ start, end } = decade) {
  const dollar = start.cpi / end.cpi;
  return { dollar, btc: end.usd / start.usd * dollar };
}

export function crossing(trips) {
  const before = 40, after = 1;
  return { before, after, trips, saved: trips * (before - after) };
}

export function asTime(minutes, de) {
  const whole = Math.floor(minutes / 60), part = minutes % 60;
  const h = de ? " Std." : " h";
  const m = de ? " Min." : " min";
  return [whole ? whole + h : "", part || !whole ? part + m : ""].filter(Boolean).join(" ");
}

export const euro = (n, de) => de ? n + " €" : "€" + n;
