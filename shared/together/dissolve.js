// Adjacent illustrations can share the screen. Wherever their type
// sits on the same baseline it must disappear before the next line.
import { print, smooth } from "./print.js";

export function letteringAt(k) {
  return [1 - smooth(2 * k), smooth(2 * k - 1)];
}

export function illustration(film, name, draw, opacity = 0) {
  const shot = print(film, name, (frame) => draw(frame, shot.ink), opacity);
  shot.ink = 1;
  return shot;
}

// By default the drawings dissolve throughout the cut. For a match
// between two moving objects, let the first reach its mark before the
// second appears. Reverse the same cut when returning to the first.
export function dissolve(film, below, above, seconds, { reverse = false, settleFirst = false } = {}) {
  return film.during(seconds, (v) => {
    const k = reverse ? 1 - v : v;
    [below.ink, above.ink] = letteringAt(k);
    above.opacity(settleFirst ? above.ink : smooth(k));
  });
}
