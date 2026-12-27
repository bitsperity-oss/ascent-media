// A stone keeps its identity when it changes bowls. A state is a partition of [0, total).
function snapshot(bowls) {
  return Object.freeze(bowls.map(pile => Object.freeze(pile)));
}

export function stones(counts) {
  if (counts.length < 2 || !counts.every(n => Number.isSafeInteger(n) && n >= 0)) throw new RangeError("Ungültige Verteilung");
  let next = 0;
  return snapshot(counts.map(n => Array.from({ length: n }, () => next++)));
}

export function move(state, from, to, ids) {
  if (!state[from] || !state[to] || from === to || ids.length === 0 ||
    new Set(ids).size !== ids.length || !ids.every(id => state[from].includes(id))) return state;
  return snapshot(state.map((pile, i) => {
    if (i === from) return pile.filter(id => !ids.includes(id));
    if (i === to) return [...pile, ...ids];
    return pile;
  }));
}
