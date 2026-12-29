// Two prints from the very same negative. Even the tear belongs to both.
// Amara compares the complete identifier with the copy from breakfast.
import { colors, glow, isCalm, line, mix, oval, plane, print, random, smooth, spark, tooth } from "../../shared/together/print.js";
import { sound } from "../../shared/together/sound.js";
import { opening } from "../../shared/together/star.js";
import { pictures } from "./card.js";
import { drawKey } from "./key.js";

function cloth(c, w, h) {
  const dice = random(71);
  c.fillStyle = colors(c.createLinearGradient(0, 0, w * 0.64, h), [[0, "#35494a"], [0.61, "#10262f"], [1, "#071522"]]);
  c.fillRect(0, 0, w, h);
  for (let i = 0; i < 17; i++) {
    const x = dice() * w;
    const beam = colors(c.createLinearGradient(x, 0, x + 250, h), [[0, "#ffecbc12"], [1, "#ffde8e00"]]);
    plane(c, [x, 0, x + dice() * 65, 0, x + 470, h, x + 390, h], beam);
  }
  for (let i = 0; i < 1800; i++) {
    const x = dice() * w, y = dice() * h;
    oval(c, x, y, 0.3 + dice() * 1.8, 0.4 + dice() * 1.4, dice() > 0.5 ? "#f5c28252" : "#fffcdb35");
  }
  tooth(c, w, h, 0.09);
}
function portrait(c) {
  c.rect(-83, -195, 166, 166);
  c.clip();
  c.drawImage(pictures, 0, 280, 240, 240, -83, -195, 166, 166);
  plane(c, [84, -92, 63, -87, 67, -84, 42, -80, 71, -82, 68, -85, 84, -86], "#fbf6e5");
}

function profile(c, name, candidate, language, scan, matched, imprint, lettering) {
  // At first the viewer only has a face and a name. The lower
  // half of the calling card comes back after the drawing of the key.
  const brief = !candidate;
  const w = 428, h = brief ? 278 : 448;

  c.fillStyle = "#ece1cb";
  c.shadowBlur = 33;
  c.shadowOffsetY = 16;
  c.shadowColor = "#01121c94";
  c.beginPath();
  c.roundRect(-w / 2, -h / 2, w, h, 7);
  c.fill();
  c.shadowBlur = c.shadowOffsetY = 0;
  c.save();
  c.beginPath();
  c.rect(-w / 2, -h / 2, w, h);
  c.clip();
  c.fillStyle = colors(c.createLinearGradient(-160, -295, 148, 50), [[0, "#fffbe9"], [0.65, "#f5eedb"], [1, "#ebdbc1"]]);
  c.fillRect(-w / 2, -h / 2, w, h);
  c.translate(-w / 2, -h / 2);
  tooth(c, w, h, 0.063);
  c.restore();
  c.save();
  c.beginPath();
  if (brief) c.translate(0, 77);
  portrait(c);
  c.restore();
  c.globalAlpha *= lettering;
  c.fillStyle = "#1e3437";
  c.textAlign = "center";
  c.font = "480 36px Fraunces";
  c.fillText("Nora Lind", 0, brief ? 93 : 16);
  if (brief) return;
  line(c, [-182, 38, 182, 38], "#90765b75", 1.3);
  c.font = '23px "Plex Mono"';
  const lines = candidate.match(/.{1,21}/g);
  for (let i = 0; i < lines.length; i++) {
    const base = 78 + i * 31;
    const seen = smooth((scan * 3 - i) * 1.4);
    c.fillStyle = "#23444a";
    c.fillText(lines[i], 0, base);
    if (seen) {
      c.save();
      c.globalAlpha *= seen;
      const match = lines[i] === name.slice(i * 21, i * 21 + 21);
      line(c, [-151, base + 6, 151, base + 6], match ? "#32766c" : "#aa5941", 1.65);
      c.restore();
    }
  }
  if (scan > 0 && scan < 1 && !isCalm) {
    const y = 44 + 106 * scan;
    glow(c, 0, y, 200, "#fba22aae", "#ffcb6700", 22);
    line(c, [-177, y, 177, y], "#fff8d5", 2);
  }
  if (imprint) {
    c.save();
    c.globalAlpha *= imprint;
    const ink = matched ? "#18645a" : "#913e2c";
    c.fillStyle = ink;
    c.font = '610 24px "Plex Sans"';
    const de = language === "de";
    const label = matched ? (de ? "Stimmt überein" : "Exact match") : (de ? "Andere Kennung" : "Different key");
    const x = -c.measureText(label).width / 2 - 15;
    if (matched) line(c, [x - 3, 186, x + 4, 193, x + 17, 176], ink, 3.8);
    else {
      line(c, [x, 178, x + 14, 192], ink, 3.3);
      line(c, [x + 14, 178, x, 192], ink, 3.3);
    }
    c.fillText(label, 15, 194);
    c.restore();
  }
}

export async function compare(film, teller, words, saved) {
  const first = !saved;
  const keys = first ? [null, null] : [drawKey().name, saved];
  let turn = 0, scan = 0, imprint = 0, breakfast = 0;
  film.cardsApart = 0;
  function fit(w, h, tall) {
    const s = tall ? Math.min((h * 0.66) / (first ? 638 : 942), w / 472) : Math.min(w / 1045, h * 0.59 / 448);
    return { s, center: h * (first ? 0.427 : 0.448), spread: (first && tall ? 165 : 245) * s };
  }
  const shot = print(film, "twins", ({ c, w, h, t, tall, cache }) => {
    cache("satin", (g) => cloth(g, w, h));
    const { s, center, spread } = fit(w, h, tall);
    const angle = isCalm ? 0 : (1 - scan) * 0.047;
    const de = words.language === "de";
    if (breakfast > 0) {
      // The reference is independent of the two prints. Follow the
      // complete key in three rows, just as on the two cards below.
      const top = center - (tall ? 480 : 242) * s;
      const row = Math.min(2, Math.floor(scan * 3));
      const size = Math.min(top * 0.23, tall ? 35 : 28);
      c.save();
      c.globalAlpha = breakfast;
      c.textAlign = "center";
      c.fillStyle = "#ffe6b4";
      c.font = '500 ' + size + 'px "Plex Sans"';
      c.fillText(de ? "Beim Frühstück gespeichert" : "Saved at breakfast", w * 0.5, top * 0.42, w * 0.9);
      c.font = '500 ' + (size * 0.79) + 'px "Plex Mono"';
      c.fillStyle = "#fffbe9";
      c.fillText(imprint === 1 ? (de ? "Alle drei Zeilen geprüft" : "All three lines checked")
        : (row + 1) + "/3   " + saved.slice(row * 21, row * 21 + 21), w * 0.5, top * 0.75, w * 0.9);
      c.restore();
    }
    // Slide the second print out from *under* the first. Its paper is
    // opaque. Let the address appear only when its rows have room.
    for (const i of [1, 0]) {
      if (i && !turn) continue;
      const shown = i && isCalm ? turn : 1;
      const lettering = i && !isCalm ? smooth((turn - 0.74) / 0.24) : 1;
      const dir = i ? 1 : -1;
      const reach = isCalm ? 1 : turn;
      const x = w / 2 + (tall ? 0 : dir * spread * reach);
      const y = center + (tall ? spread * dir * reach : 0);
      c.save();
      c.translate(x, y);
      c.rotate(angle * (i ? mix(-1, 1.5, turn) : -1));
      c.scale(s, s);
      c.globalAlpha = shown;
      if (saved && keys[i] === saved) {
        glow(c, 0, 0, 398, "rgba(255,215,112," + imprint * 0.78 + ")", "#ffbe4400");
      }
      profile(c, saved, keys[i], words.language, scan, keys[i] === saved, imprint, lettering);
      if (keys[i] === saved && imprint) spark(c, 186, -170, 15 * imprint, "#bf7722");
      c.restore();
    }
    if (!isCalm) for (let j = 0; j < 52; j++) {
      const a = j * 2.71;
      const x = (w * 0.5 + w * Math.cos(a) + 1.1 * w + t * 5) % w;
      const y = h * ((Math.sin(a * 1.6) + 1 + t * 0.018) % 1);
      const r = 1.1 + Math.cos(a * 1.83 + t);
      oval(c, x, y, r, r, "#ffdf973f");
    }
  });
  if (first) {
    shot.opacity(1);
    await opening(film, { to: () => {
      const { s, center } = fit(film.W, film.H, film.isTall);
      return { x: film.W / 2, y: center - s * 35, size: 23 };
    }, hold: 0.52, seconds: 1.15 });
    const puzzle = teller.tell("guess", { rest: 0.78 });
    void sound.cue("page", { pan: 0.3 });
    await film.during(0.82, (k) => (film.cardsApart = turn = smooth(k)));
    await puzzle;
  } else {
    teller.ready("twins", "compare", "match", "take");
    void sound.cue("page");
    await shot.fade(1, 0.67);
    const two = teller.tell("twins", { rest: 0.5 });
    await film.wait(teller.at("twins", words.language === "de" ? "Zweimal" : "Two"));
    void sound.cue("page", { pan: 0.3 });
    await film.during(1.13, (k) => (film.cardsApart = turn = smooth(k)));
    await two;
    const found = teller.tell("compare", { rest: 0.8 });
    await film.wait(teller.at("compare", words.language === "de" ? "öffentlichen" : "public"));
    await film.during(0.65, (k) => (breakfast = smooth(k)));
    await found;
    const verdict = teller.tell("match", { rest: 1.07 });
    await film.during(2.42, (k) => (scan = k));
    film.comparison = keys.map((candidate) => candidate === saved);
    sound.note("glass", 78, { loud: 0.16, wet: 0.7 });
    await film.during(0.45, (k) => (imprint = smooth(k)));
    await verdict;
    await film.wait(0.48);
  }
  await shot.fade(0);
  shot.remove();
}

// The same torn print comes back on a new message. Nothing on the slip
// indicates whether it was signed. That question belongs to the next film.
export async function invitation(film, teller, words) {
  // The next film opens on the same ink, a full stop and a question mark.
  const markAt = teller.at("next", words.language === "de" ? "Fragezeichen" : "question mark");
  film.punctuation = 0;
  const shot = print(film, "breakfast", ({ c, w, h, tall, t }) => {
    const top = tall || w < h * 1.33;
    const k = Math.min(1.05, w * (top ? 0.88 : 0.409) / 660);
    c.translate(w * (top ? 0.5 : 0.757), h * (top ? 0.164 : 0.274));
    if (!isCalm) {
      c.translate((1 - smooth(t / 0.72)) * 55, 0);
      c.rotate(0.026 + 0.007 * Math.sin(t * 0.91));
    }
    c.scale(k, k);
    c.shadowBlur = 29;
    c.shadowOffsetY = 15;
    c.shadowColor = "#1c100ea0";
    c.fillStyle = colors(c.createLinearGradient(-262, -89, 262, 82), [[0, "#fffbe9"], [0.65, "#f5eedb"], [1, "#ebdbc1"]]);
    c.beginPath();
    c.roundRect(-330, -84, 660, 168, 7);
    c.fill();
    c.shadowBlur = c.shadowOffsetY = 0;
    c.save();
    c.translate(-330, -84);
    c.clip();
    tooth(c, 660, 168, 0.065);
    c.restore();
    // A copy of the exact photograph and torn edge from the calling card.
    c.save();
    c.translate(-249, 72);
    c.scale(0.71, 0.71);
    portrait(c);
    c.restore();
    c.fillStyle = "#705844";
    c.font = '530 28px "Plex Sans"';
    c.fillText("Nora Lind", -162, -20);
    line(c, [-162, -4, 296, -4], "#946a465e", 1.6);
    c.font = "475 41px Fraunces";
    c.fillStyle = "#1e3437";
    c.save();
    c.translate(-162, 46);
    const phrase = words.of("invitation").slice(0, -1);
    const width = c.measureText(phrase).width;
    const room = Math.min(1, 462 / (width + c.measureText("?").width * 1.55));
    c.scale(room, 1);
    c.fillText(phrase, 0, 0);
    c.translate(width, 0);
    const size = isCalm ? 1 : 1 + film.punctuation * 0.35;
    c.scale(size, size);
    if (film.punctuation) {
      c.fillStyle = "#92380e";
      c.font = "640 41px Fraunces";
    }
    c.fillText("?", 0, 0);
    c.restore();
  });
  const question = teller.tell("next", { rest: 0.6 });
  void film.wait(markAt - 0.2).then(() => film.during(0.39, (k) => (film.punctuation = smooth(k))));
  void sound.cue("page", { level: 0.36, pan: 0.3 });
  await shot.fade(1, 0.73);
  await question;
  await shot.fade(0, 0.64);
  shot.remove();
}
