// Both sides of the tag end at the same amount. The bakery can now
// quote it from its own figures even with no exchange rate at hand.
export const tag = { euros: 3, satsPerEuro: 1000, flour: 500, labour: 1700, other: 800 };
export const converted = tag.euros * tag.satsPerEuro;
export const quoted = tag.flour + tag.labour + tag.other;
