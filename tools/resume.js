// Some details are drawn afresh at each performance. Record each appearance
// of the same prop in one take. Never fix or save keys or signing randomness.
// Boundaries use the actual recording, including when a portrait borrows it.
const takes = {
  number: [["stepOne", "stepTwo", 0, 2], ["stepThree", "next", -1]],
  hers: [["idea", "take"]],                // the wallet stays in view after the mint closes
  gravity: [["river", "build"]],           // signatures on the commission and revisions
};

export function resumeAt(name, saved, fps, lines) {
  // The knots in the third film follow one signature all the way to the end.
  // In the bay the paintings on the locks are still visible when the
  // next random paths light up. There is no clean cut between the two.
  // In Moonstone even the shape of the stone depends on the new key.
  if (name === "say" || name === "moonstone" || name === "flash") return 0;
  let from = Math.max(0, saved - fps);
  const runs = takes[name];
  if (!runs) return from;
  if (!lines) return 0;
  const at = (key, offset) => {
    const start = lines.find(line => line.key === key)?.begin;
    if (!Number.isFinite(start)) throw new Error(`Missing cue for ${name}: ${key}`);
    return Math.max(0, Math.round((start + offset) * fps));
  };
  for (const [first, last, lead = 0, tail = 0] of runs) {
    const begin = at(first, lead);
    const end = at(last, tail);
    if (from > begin && from < end) return begin;
  }
  return from;
}
