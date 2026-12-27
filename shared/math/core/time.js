import { clamp, ease } from "./numbers.js";

// All coordinates of a film are a function of its absolute time, including after a seek.
export function timeline(cues, duration) {
  if (!Number.isFinite(duration) || duration <= 0 || !cues.length || cues[0].at !== 0 ||
    cues.some(({ at }, i) => !Number.isFinite(at) || at >= duration || (i && at <= cues[i-1].at))) {
    throw new RangeError("Schnittmarken müssen ab null streng steigen und vor dem Filmende liegen.");
  }
  return (time, reduced = false) => {
    const t = clamp(time, 0, duration);
    const index = cues.findLastIndex(cue => cue.at <= t);
    const cue = cues[index], next = cues[index + 1]?.at ?? duration;
    const age = t - cue.at, length = next - cue.at;
    function between(a, b) {
      return reduced ? Number(age >= (a + b) / 2) : ease((age - a) / (b - a));
    }
    return { t, index, cue, age, length, fraction: age / length, reduced, between };
  };
}

export function clock(seconds) {
  const sec = Math.max(0, Math.floor(seconds));
  return Math.floor(sec / 60) + ":" + String(sec % 60).padStart(2, "0");
}
