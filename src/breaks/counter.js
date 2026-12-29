// Tomás's oven, Ida's side of the counter, then the open books.
// The loaves are the ones from the earlier walk through the bakery.
import { colors, glow, isCalm, line, mix, oval, smooth, spark, tooth } from "../../shared/together/print.js";
import { plank } from "../../shared/together/bread.js";
import { box, letter, sans } from "../../shared/together/typeset.js";
import { batch, inside, supper } from "../hold/bakery.js";
import { cashbook, days, vault } from "./figures.js";
import { bound, disc, printed } from "./ledger.js";

const { max, min, sin, cos, PI } = Math;
const ink = "#2d3838", rust = "#93361d", blue = "#0e584e", faint = "#5b5241";
const gold = "#ffc16b", paper = "#fff2ce", sage = "#a3e4c6";
const euros = (de, n) => de ? n.toLocaleString("de") + " €" : "€" + n.toLocaleString("en");
const page = (de, a, b) => de ? a : b;

export function counter({ c, w, h, t, cache }, s, de, letters = 1) {
  const x = w / 2;
  const time = isCalm ? 0.6 : t;
  const tall = w < h * 1.2;
  const words = (a, b) => page(de, a, b);
  cache("table", g => {
    plank(g, w, h);
    g.fillStyle = "#160b17ac";
    g.fillRect(0, 0, w, h);
    glow(g, x, h * 0.45, w * 0.65, "#f18d354a");
    tooth(g, w, h, 0.055);
  });
  const title = s.purse > 0.55 ? words("Idas Einkauf", "Ida’s basket")
    : s.demand > 0.5 ? words("Alter Ofen · Weniger Nachfrage", "Old oven · Fewer orders")
    : s.stove > 0 || s.air > 0 ? words("Besserer Ofen", "Better oven")
    : words("Gestern", "Yesterday");
  // Move the heading out of the brick arch's way as it appears.
  const tag = h * (tall ? 0.064 : mix(0.087, 0.065, s.stove));
  const titleSpace = tall ? 1 : mix(1, 0.94, s.stove);
  printed(c, titleSpace * letters, () => letter(c, title, x, tag, tall ? 50 : 42, gold, w * 0.84));
  // The totals in Tomás’s till and the price of Ida’s basket can
  // occupy the same space on a phone. Retire the type first, before
  // the new illustration appears. Keep the trays in the dissolve.
  const tillInk = 1 - smooth(max(s.stove, s.purse) * 3);
  const reveal = value => smooth((3 * value - 1) / 2);
  printed(c, reveal(s.stove), () => {
    // Drop the oven a little below its heading on the wide print.
    c.translate(0, tall ? 0 : h * 0.042);
    inside(c, w, h, s, time, de, cache);
  });
  printed(c, (1 - s.stove) * (1 - s.purse), () => {
    batch(c, w, h, s, de, cache, ({ x, y, size, dx, count, side }) => {
      // Fade in the price for this day. Crossing half opacity must
      // never change the amount on a customer's price tag.
      const day = s.demand ? days.demand : s.extra ? days.output : days.yesterday;
      const by = day.price;
      const rise = side ? 1.61 : 1.14;
      const center = y + size * (side ? 0 : 0.18);
      const width = dx * 9.15;
      c.save();
      c.globalAlpha *= letters * tillInk;
      letter(c, count + words(" Brote", " loaves"), x, center - size * rise, size * 1.13, paper, width);
      printed(c, s.price, () => letter(c, "× " + euros(de, by), x, center, size * 0.95, gold, width, sans));
      printed(c, s.sales, () => {
        line(c, [x - width * 0.37, center + size * rise * 0.52, x + width * 0.37, center + size * rise * 0.52], "#ffe0bc9b", 2);
        letter(c, euros(de, count * by), x, center + size * rise * 1.2, size * 1.18, count * by < days.yesterday.sales ? "#ffb594" : sage, width);
      });
      c.restore();
    });
  });
  printed(c, reveal(s.purse), () => supper(c, w, h, de, s.fifth, time));
}

// Aligned cash flows. The available sum belongs above the loan payment.
// A negative amount would imply he has already made the payment.
export function till({ c, w, h, cache, tall }, s, de, letters = 1) {
  cache("book", g => bound(g, w, h, tall, false));
  c.globalAlpha *= letters;
  const words = (a, b) => page(de, a, b);
  const width = min(w * 0.386, h * 0.74);
  const f = min(w * 0.053, h * 0.047);
  const cols = [cashbook(days.yesterday), cashbook(days.demand)];
  const right = w * 0.735;
  for (const [i, d] of cols.entries()) {
    const x = i ? right : w - right;
    const caption = i ? words("Heute", "Today") : words("Gestern", "Yesterday");
    const amount = n => euros(de, n);
    letter(c, caption, x, h * 0.146, f * 1.23, ink, width);
    letter(c, i ? words("Weniger Nachfrage", "Fewer orders") : words("Gewohnter Preis", "Usual price"), x, h * 0.204, f * 0.66, faint, width, sans);
    const lineItem = (a, y, label, value, shade = ink, emphasis = 0) => {
      printed(c, a, () => {
        const font = f * (emphasis ? 1.22 : 0.94);
        if (tall) {
          letter(c, label, x, h * (y - 0.02), f * 0.73, shade, width, sans);
          letter(c, value, x, h * (y + 0.021), font, shade, width);
        } else {
          letter(c, label, x - width * 0.475, h * y, f * 0.76, shade, width * 0.51, sans, "left");
          letter(c, value, x + width * 0.475, h * y, font, shade, width * 0.44, undefined, "right");
        }
      });
    };
    lineItem(1, 0.30, words("Einnahmen", "Sales"), amount(d.sales));
    lineItem(s.fixed, 0.412, words("Verplant", "Committed"), "− " + amount(d.fixed));
    printed(c, s.fixed, () => line(c, [x - width * 0.48, h * 0.476, x + width * 0.48, h * 0.476], "#523e2888", 2));
    lineItem(i ? s.before : s.first, 0.534, words("Verfügbar", "Available"), amount(d.available), blue);
    lineItem(s.due, 0.646, words("Fällige Rate", "Due today"), amount(d.due), ink);
    const lack = d.missing > 0;
    const shade = lack ? rust : blue;
    const alpha = i ? s.short : s.first;
    printed(c, alpha, () => {
      box(c, x - width * 0.524, h * 0.704, width * 1.048, h * 0.105, 10, shade + "12");
      box(c, x - width * 0.524, h * 0.704, width * 1.048, h * 0.105, 10, shade + "77", 2.4);
    });
    lineItem(alpha, 0.758, lack ? words("Es fehlen", "Shortfall") : words("Übrig", "Left over"), amount(lack ? d.missing : d.surplus), shade, true);
  }
}

// A bearer note, threaded at one edge, sealed in wax. The printed
// promise stays intact even when the last gram has been handed over.
function slip(c, x, y, w, paid, held, seal = 0) {
  c.save();
  c.translate(x, y);
  c.scale(w / 112, w / 112);
  c.rotate(held * -0.07);
  c.shadowBlur = held ? 14 : 4;
  c.shadowOffsetY = 3 + held * 6;
  c.shadowColor = "#30200c55";
  const fill = colors(c.createLinearGradient(-53, -31, 51, 24), [[0, "#fdf1c8"], [0.35, "#f4d296"], [1, "#ffefbc"]]);
  box(c, -56, -34, 112, 68, 3, fill);
  c.shadowColor = "transparent";
  box(c, -53, -31, 106, 62, 2, held ? rust : "#734d2c", 1.7);
  for (let k = 0; k < 15; k++) {
    const y = 12 * sin(k * PI / 7.5);
    const a = 0.57 * cos(k * PI / 7.5);
    c.beginPath();
    c.ellipse(-31, y, 16, 5, a, 0, 2 * PI);
    c.strokeStyle = "#91672671";
    c.lineWidth = 0.78;
    c.stroke();
  }
  letter(c, "1 g", 12, -3, 32, "#5e4125", 54);
  oval(c, 39, 20, 10, 9.5, rust);
  spark(c, 39, 20, 6);
  if (!isCalm && seal > 0 && seal < 1) {
    // Let the same light catch the wax and its embossed star.
    const sheen = sin(seal * PI);
    printed(c, sheen, () => {
      glow(c, 34 + 10 * seal, 17, 18, "#ffcb5bcd");
      spark(c, 39, 20, 6 + 4 * sheen, "#fffce8");
    });
  }
  if (paid) printed(c, paid, () => {
    line(c, [-48, 27, 47, -26], blue, 4);
    line(c, [-48, -27, 47, 26], blue, 4);
  });
  c.restore();
}

export function notes({ c, w, h, tall, cache, t }, s, de) {
  cache("cover", g => bound(g, w, h, tall, false));
  const words = (a, b) => page(de, a, b);
  const f = min(w * 0.053, h * 0.047);
  const span = min(w * 0.371, h * 0.72);
  const left = w * 0.264, right = w - left;
  const step = span / 5;
  const dy = min(step * (tall ? 1.32 : 0.76), h * 0.099);
  const xx = (i, x) => x + (i % 5 - 2) * step;
  const yy = i => h * 0.448 + (Math.floor(i / 5) - 0.5) * dy;
  const first = Math.round(s.ten * 10);
  const extra = Math.round(s.extra * 10);
  const n = first + extra;
  const paid = Math.min(10, Math.floor(s.exchange * 10));
  const { open, left: remaining } = vault(n, paid);
  const ask = s.eleventh;
  const back = s.unpaid;
  const held = ask * (1 - back);
  for (const [i, x] of [left, right].entries()) {
    const label = i ? words("Goldscheine", "Gold notes") : words("Im Tresor", "In the vault");
    letter(c, label, x, h * 0.156, f * 1.1, ink, span * 1.05);
    const count = i ? open : remaining;
    const named = i ? count + words(" offen", " outstanding") : count + " g " + words("Gold", "gold");
    letter(c, named, x, h * 0.248, f * 1.12, (i ? open > remaining : s.empty > 0.5) ? rust : blue, span, sans);
    line(c, [x - span * 0.49, h * 0.319, x + span * 0.49, h * 0.319], "#63392771", 2);
  }
  // Count the notes separately. Lift the eleventh above both pages.
  for (let i = 0; i < n; i++) {
    const x = xx(i, right), y = yy(i);
    const stamped = i < 10 ? smooth(s.exchange * 10 - i) : 0;
    if (i === 10 && ask) {
      // The eleventh place stays empty until the same note returns.
      printed(c, held * 0.42, () => box(c, x - step * 0.422, y - step * 0.246,
        step * 0.844, step * 0.492, 2, rust, 1.3));
      continue;
    }
    printed(c, 1 - stamped * 0.72, () => slip(c, x, y, step * 0.89, stamped, 0));
  }
  for (let i = 0; i < 10; i++) {
    const k = smooth(s.exchange * 10 - i);
    const x = xx(i, left), y = yy(i) - h * 0.027 * ask;
    c.beginPath();
    c.ellipse(x, y + 2.7, step * 0.31, step * 0.286, 0, 0, Math.PI * 2);
    const trace = isCalm ? 0 : max(0, 1 - Math.abs(s.empty * 3 - 1 - i / 9));
    c.strokeStyle = "#a078414a";
    c.lineWidth = 2.5;
    c.stroke();
    if (trace) printed(c, trace * 0.75, () => {
      c.lineWidth = 3.4;
      c.strokeStyle = rust;
      c.stroke();
    });
    if (k === 1) continue;
    // With less motion the gram disappears at its place in the
    // vault as the corresponding note is crossed out on the right.
    const px = isCalm ? x : mix(x, xx(i, right), k);
    const py = y - (isCalm ? 0 : sin(k * PI) * min(h * 0.095, 55));
    printed(c, isCalm ? 1 - k : 1 - smooth((k - 0.75) * 4), () => {
      disc(c, px, py, step * 0.337, "1");
      if (!isCalm && i === Math.floor(t * 0.64) % 10) spark(c, px + step * 0.17, py - step * 0.2, 4 + 2 * sin(t * 4));
    });
  }
  if (ask) {
    // Leave all nine remaining notes visible. Under the ten empty
    // impressions there is room for the claim, even on a narrow phone.
    const size = min(step * 2.45, h * 0.217);
    const home = xx(10, right);
    const y = h * 0.596;
    if (isCalm) {
      printed(c, 1 - held, () => slip(c, home, yy(10), step * 0.89, 0, 0));
      printed(c, held, () => slip(c, left, y, size, 0, 1));
    } else {
      const arc = sin(PI * back) * min(step * 0.37, h * 0.054);
      slip(c, mix(home, left, held), mix(yy(10), y, held) - arc,
        mix(step * 0.89, size, held), 0, held, s.seal);
    }
  }
  const promise = words("1 Schein = 1 g", "1 note = 1 g");
  printed(c, s.ten * (1 - smooth(2.15 * ask)), () => letter(c, promise, left, h * 0.696, f * 0.83, ink, span, sans));
  const appearance = smooth(2.15 * ask - 1.15);
  const proof = smooth((s.seal - 0.46) * 2);
  const rest = isCalm ? 0 : back * 0.097;
  printed(c, appearance * (1 - smooth(s.seal * 2.25)), () =>
    letter(c, words("Elfter Schein", "Eleventh note"), left, h * 0.707, f * 0.84, ink, span, sans));
  printed(c, proof * (1 - smooth(back * 2.5)), () =>
    letter(c, words("Echter Schein", "Genuine note"), left, h * (0.707 - rest), f * 0.84, blue, span, sans));
  printed(c, smooth((back - 0.46) * 2), () =>
    letter(c, words("1 g je Schein", "1 g per note"), left, h * (0.707 - rest), f * 0.84, ink, span, sans));
  printed(c, s.empty, () =>
    letter(c, words("Kein Gold übrig", "No gold left"), left, h * (0.757 - rest), f * 0.96, rust, span));
}
