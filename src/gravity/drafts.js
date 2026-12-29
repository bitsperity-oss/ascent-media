// Leave the first draft unmarked. Follow the flood level from the rock
// into the model, then replace the photograph with the first draft.
import { glow, isCalm, mix, smooth, spark } from "../../shared/together/print.js";
import { letteringAt } from "../../shared/together/dissolve.js";
import { letter, sans } from "../../shared/together/typeset.js";
import { waterline } from "../../shared/together/reach.js";
import { elevation, night, notebook, photograph } from "./survey.js";

const cream = "#fff2cc", moss = "#98ebcb", sun = "#ffda8b";

export function drafts({ c, w, h, tall, cache }, s, de) {
  cache("paper", g => night(g, w, h));
  const width = Math.min(w * (tall ? 0.812 : 0.427), h * (tall ? 0.408 : 0.84));
  const height = width * 0.564, mid = w / 2;
  // The reference photo gives up its place to the first drawing.
  // Keep the heading and card labels legible through that dissolve.
  const [leaving, entering] = letteringAt(s.first);
  const heading = s.first > 0.5 ? de ? "Nora vergleicht" : "Nora compares"
    : de ? "Wo wäre das Wasser gewesen?" : "Where would the water have been?";
  c.save();
  c.globalAlpha *= leaving + entering;
  letter(c, heading, mid, h * (tall ? 0.077 : 0.095), tall ? 47 : 46, cream, w * 0.88);
  c.restore();
  const position = i => [mid + (tall ? 0 : (i - 0.5) * w * 0.48),
    h * (tall ? (i ? 0.615 : 0.29) : 0.457)];
  const label = i => (de ? "Entwurf " : "Draft ") + (i + 1);
  function card(i, text, opacity, paint, bright = false, ink = opacity) {
    if (opacity <= 0) return;
    const [x, y] = position(i);
    const place = isCalm ? x : x + 37 * (1 - opacity) * (i ? 1 : -1);
    c.save();
    c.save();
    c.globalAlpha *= ink;
    letter(c, text, place, y - height / 2 - (tall ? 49 : 42), tall ? 36 : 32, bright ? moss : sun, width, sans);
    c.restore();
    c.globalAlpha *= opacity;
    if (bright) glow(c, x, y, width * 0.71, "#8de1ba4d", "#8de1ba00", height * 0.76);
    notebook(c, place, y, width, height, "#ffefd2", 0);
    paint();
    c.restore();
  }

  const photo = de ? "Noras Foto" : "Nora’s photo";
  card(0, photo, s.reference * (1 - s.first), () => photograph(c, width, height, s.photo, s.match), false, s.reference * leaving);
  card(0, label(0), s.first, () => elevation(c, width, height, 0, 0, de), false, entering);
  card(1, label(s.draw === 1 ? 1 : 0), s.proposal, () =>
    elevation(c, width, height, s.draw, 0, de, s.space), s.accept === 1);
  // A stroke of warm light carries the viewer's eye to the pencil.
  // It starts where the photograph's own circle was drawn, on either screen.
  if (!isCalm && s.stroke > 0 && s.stroke < 1) {
    const [fromX, fromY] = position(0), [toX, toY] = position(1);
    const geo = waterline(1296, 744);
    const scale = mix(1, 1.87, s.photo) * Math.max(width / 1296, height / 744);
    const x0 = fromX + (geo.left - 38 - 648) * scale;
    const y0 = fromY + mix((geo.tide - 372) * scale, -0.015 * height, s.photo);
    const x1 = toX - width * (0.5 - 28 / 554), y1 = toY + height * 0.229;
    for (let i = 13; i >= 0; i--) {
      const t = smooth(Math.max(0, s.stroke - i * 0.012)), bow = Math.sin(t * Math.PI);
      const x = mix(x0, x1, t) - (tall ? w * 0.11 : 0) * bow;
      const y = mix(y0, y1, t) - (tall ? 0 : h * 0.12) * bow;
      const r = (1 - i / 14) * width * 0.013;
      glow(c, x, y, r * 2.8, "#ffbd58a3", "#ffd77e00");
      if (i === 0) spark(c, x, y, r, cream);
    }
  }
  if (s.accept > 0) {
    c.save();
    c.globalAlpha *= s.accept;
    const receipt = de ? "Angenommen  ·  Entwurf 2" : "Accepted  ·  Draft 2";
    letter(c, receipt, mid, h * (tall ? 0.781 : 0.747), tall ? 36 : 35, moss, w * 0.91, sans);
    c.restore();
  }
}
