// Only explicit moves enter the history. Hovering, resizing and playing a transition never do.
export function historyOf(initial, limit = 100) {
  const past = [], future = [];
  let current = initial;
  return {
    get value() { return current; },
    get canUndo() { return past.length > 0; },
    get canRedo() { return future.length > 0; },
    set(next) {
      if (next === current) return;
      past.push(current);
      if (past.length > limit) past.shift();
      future.length = 0;
      current = next;
    },
    undo() { if (past.length) { future.push(current); current = past.pop(); } },
    redo() { if (future.length) { past.push(current); current = future.pop(); } },
    reset() { this.set(initial); },
  };
}
