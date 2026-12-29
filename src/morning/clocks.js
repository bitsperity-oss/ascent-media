// The faces both show minutes still to work. One is for the euro
// savings, one for the very same amount set aside in bitcoin.
import { colors, glow, isCalm, line, oval, random, smooth, spark, tau, tooth } from "../../shared/together/print.js";
import { letter, sans } from "../../shared/together/typeset.js";
import { bezel, carpenter, gold, moss, pairLayout, paper, track } from "./bench.js";
import { bitcoin, dialMinutes, euro, euros, saved } from "./measure.js";

const { sin, cos, PI } = Math;
function enamel(c, w, h, tall, faces, r) {
  c.fillStyle = colors(c.createLinearGradient(0, 0, w * 0.21, h), [
    [0, "#102226"], [0.45, "#265257"], [1, "#101d26"]]);
  c.fillRect(0, 0, w, h);
  const draw = random(128);
  const mid = h * 0.43;
  // Fine guilloché lines under the enamel.
  for (let k = 0; k < 72; k++) {
    const points = [];
    for (let x = -4; x < w + 12; x += 8) {
      const t = x / w;
      points.push(x, mid + (k - 36) * 6 + 27 * cos(t * 37 + k * 0.09) + 32 * sin(t * 5 + k * 0.1));
    }
    line(c, points, k % 2 ? "#89d1aa23" : "#1017263b", draw() + 0.28);
  }
  for (const [x, y] of faces) {
    glow(c, x, y, r * 1.5, "#061423c7");
    bezel(c, x, y, r, dialMinutes, 6, dialMinutes);
    track(c, x, y, r * 235 / 280, 0, 1, "#10262eeb", r * 0.054);
  }
  tooth(c, w, h, 0.047);
}

// The same window is reflected in both brass rims. Keep the two
// scales and their hands completely still while the values are read.
function reflection(c, x, y, r, angle, light) {
  c.save();
  c.translate(x, y);
  c.rotate(angle);
  const a = r * 0.948;
  c.globalAlpha *= light;
  glow(c, a, 0, r * 0.257, "#fff2bc42");
  c.beginPath();
  c.arc(0, 0, r, 0, tau);
  c.arc(0, 0, r * 0.92, 0, tau, true);
  c.clip("evenodd");
  const span = r * 0.5;
  c.fillStyle = colors(c.createLinearGradient(0, -span, 0, span), [
    [0, "#ffce8400"], [0.33, "#ffcc7b41"], [0.45, "#ffefbad8"],
    [0.5, "#ffffedff"], [0.54, "#ffeca8b3"], [0.65, "#fcdcb148"], [1, "#efbf7600"]]);
  c.fillRect(0, -span, r, span * 2);
  c.restore();
}

// The last drop from the previous film reflected in the brass. It falls
// once, then the ripples give way to the value at the time of purchase.
function drop(c, x, y, r, u) {
  if (u <= 0 || u >= 1) return;
  c.save();
  c.translate(x, y);
  c.scale(r / 280, r / 280);
  const pulse = smooth(u / 0.14) * smooth((1 - u) / 0.28);
  c.globalAlpha *= pulse;
  const height = isCalm ? -34 : -116 + 140 * Math.min(1, u / 0.4) ** 2;
  for (let i = 0; i < 3; i++) {
    const k = isCalm ? 0.85 - i * 0.29 : u * 1.64 - 0.64 - i * 0.132;
    if (k <= 0) continue;
    c.beginPath();
    c.ellipse(0, 50, 158 * k, 36 * k, 0, 0, tau);
    c.strokeStyle = i ? "#a3f9ddad" : "#fcdd90ad";
    c.lineWidth = 3;
    c.stroke();
  }
  if (u < 0.4 || isCalm) {
    glow(c, 0, height, 74, "#ffb94b77");
    oval(c, 0, height, 16, 23, gold);
    oval(c, -6, height - 6, 4, 8, paper);
  }
  c.restore();
}

export function twoClocks({ c, w, h, tall, cache, t = 0 }, s, de, letters = 1) {
  const { cy, r, apart, faces } = pairLayout(w, h, tall);
  cache("enamel", (g) => enamel(g, w, h, tall, faces, r));
  const now = isCalm ? 0 : t;
  const sun = sin(now * 0.38 + 0.2);
  glow(c, w * (0.32 + 0.27 * sun), cy - r * 1.24, r * 2.45, "#ceeeab14");
  c.globalAlpha *= letters;
  const cash = n => euro(n, de);
  const caption = de ? "BEISPIEL   ·   HOBEL " + cash(euros.price) + "   ·   20 €/STD."
    : "EXAMPLE   ·   " + cash(euros.price) + " PLANE   ·   €20/H";
  letter(c, caption, w / 2, h * (tall ? 0.08 : 0.053), tall ? 29 : 21, paper, w * 0.89, sans);
  letter(c, de ? "Noch zu arbeiten" : "Extra work needed", w / 2, h * (tall ? 0.147 : 0.116), tall ? 57 : 43, gold, w * 0.9);
  for (const [i, [x, y]] of faces.entries()) {
    const angle = -2.02 + 0.47 * sin(now * 0.48 - i * 0.27) - 0.23 * i;
    reflection(c, x, y, r, angle, 0.79 + sun * 0.18);
    reflection(c, x, y, r, angle + PI, 0.45 - sun * 0.15);
    const tint = i ? moss : gold;
    const value = i ? bitcoin : euros;
    const size = r / 280;
    const width = 1.88 * apart;
    const name = i ? "Bitcoin" : de ? "Euro ohne Zins" : "Euros, no interest";
    const seen = i ? s.btc : s.cash;
    const priced = i ? s.proceeds : s.cash;
    const timed = i ? s.covered : s.work;
    const initial = cash(value.initial);
    c.save();
    c.globalAlpha *= seen;
    letter(c, name, x, y - r - (tall ? 111 : 54), tall ? 41 : 31, tint, width);
    c.restore();
    // Display the capital in the same position throughout the comparison.
    const holding = priced ? initial + "  →  " + cash(value.savings) : initial;
    letter(c, holding, x, y - r - (tall ? 53 : 20), tall ? 36 : 26, paper, width, sans);
    // Repeat the same plane from the bench in both faces. Each of the
    // two purchases replaces its miniature with the time still owed.
    const fade = i ? s.btc : s.cash;
    if (fade < 1) {
      c.save();
      c.globalAlpha *= 1 - fade;
      const cut = isCalm || i === 0 ? 1 : smooth(t / 1.9);
      carpenter(c, x, y, size * 0.96, cut, (1 - cut) * r * 0.09);
      c.restore();
    }
    if (i) drop(c, x, y, r, s.drop);
    if (timed) {
      const fraction = value.minutes / dialMinutes * timed;
      const phi = fraction * tau - PI / 2;
      c.save();
      c.globalAlpha *= smooth(timed * 5);
      c.lineCap = "round";
      track(c, x, y, size * 235, 0, fraction, tint, 11 * size);
      const px = x + size * 235 * cos(phi), py = y + size * 235 * sin(phi);
      glow(c, px, py, size * 39, i ? "#88ffbebe" : "#fcc565c1");
      spark(c, px, py, size * 11, paper);
      if (timed === 1) {
        letter(c, String(value.minutes), x, y - size * 30, size * 146, tint, r * 0.95);
        letter(c, de ? "Minuten" : "minutes", x, y + size * 76, size * 46, paper, r * 1.04, sans);
      }
      c.restore();
    }
    const balance = i ? s.reserve : s.short;
    if (balance) {
      const amount = i ? cash(value.left) + (de ? " übrig" : " left") : cash(value.short) + (de ? " fehlen" : " short");
      c.save();
      c.globalAlpha *= balance;
      letter(c, amount, x, y + r + (tall ? 64 : 32), tall ? 41 : 31, tint, width, sans);
      c.restore();
    }
  }
  if (s.delta) {
    const note = de ? saved + " Minuten weniger Arbeit" : saved + " fewer minutes of work";
    c.save();
    c.globalAlpha *= s.delta;
    c.shadowColor = "#0e1c2a";
    c.shadowBlur = 12;
    letter(c, note, w / 2, h * (tall ? 0.714 : 0.776), tall ? 51 : 38, moss, w * 0.89);
    c.restore();
  }
}
