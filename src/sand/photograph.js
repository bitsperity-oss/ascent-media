// Make an actual PNG, keep URL + digest inside the signed post, send
// separate copies to the relay and to Jonas. No network or local storage.
import { sha256 } from "@noble/hashes/sha2.js";
import { bytesToHex, createKey, holds, idOf, sign } from "../../shared/together/nostr.js";
import { compareInk, emptyFrame, windowLight } from "./lamplight.js";
import { summerPhoto, waterline } from "../../shared/together/reach.js";
import { colors, glow, isCalm, line, mix, oval, print, random, smooth, spark, tooth } from "../../shared/together/print.js";

const url = "https://tal.example/07.png";
const fingerprint = (bytes) => bytesToHex(sha256(bytes));
const short = (hex) => hex.slice(0, 8) + "…" + hex.slice(-8);

export function archive() {
  const panel = summerPhoto();
  const { width: w, height: h } = panel;
  // An actual copy of the encoded file. Keep the **bytes**, not a second
  // drawing or a pointer to the same canvas. Decoding after copying is part
  // of the restore test.
  const raw = atob(panel.toDataURL("image/png").split(",")[1]);
  const file = Uint8Array.from(raw, (ch) => ch.charCodeAt(0));
  const tag = ["imeta", "url " + url, "m image/png", "x " + fingerprint(file)];
  const signer = createKey();
  const kept = {};
  for (const [language, caption] of [["de", "Hier stand das Wasser."], ["en", "The water rose this high."]]) {
    const event = sign(signer, caption + "\n" + url, 1752034200, [tag]);
    kept[language] = JSON.stringify(event);
  }
  panel.width = panel.height = 1;
  const copy = file.slice();
  const ready = createImageBitmap(new Blob([copy], { type: "image/png" }));
  const proof = { stored: false, retrieved: false, match: false, recovered: false, bytes: 0, backup: false, opened: false };
  const onRelay = {};
  const originals = {};
  return {
    proof,
    originals,
    store() {
      Object.assign(onRelay, kept);
      proof.stored = true;
    },
    read() {
      if (!proof.stored) throw new Error("Missing copy in Beacon");
      // The serialized event contains no image bytes. Re-read the event
      // before showing the acknowledgement, even for the other language.
      for (const [language, stored] of Object.entries(onRelay)) {
        const event = JSON.parse(stored);
        if (!holds(event) || event.id !== idOf(event) || !event.content.includes(url)) throw new Error("Missing signed post");
        originals[language] = event;
      }
      proof.retrieved = true;
    },
    async recover() {
      const bitmap = await ready;
      if (bitmap.width !== w || bitmap.height !== h) throw new Error("File not restored");
      proof.bytes = copy.length;
      proof.recovered = true;
      return bitmap;
    },
    compare() {
      const received = fingerprint(copy);
      const expected = originals.de.tags[0].find((item) => item.startsWith("x ")).slice(2);
      proof.match = proof.retrieved && proof.recovered && expected === received;
      return { expected, received };
    },
    // The test at the end reads only the two things Nora copied. Decode
    // again, without the original bitmap, relay, URL or Jonas’s copy.
    async backup() {
      if (!proof.match) throw new Error("Unverified file");
      const bytes = copy.slice();
      const texts = Object.fromEntries(Object.entries(originals).map(([lang, post]) => [lang, JSON.stringify(post)]));
      proof.backup = true;
      const posts = {};
      for (const [lang, text] of Object.entries(texts)) {
        const post = JSON.parse(text);
        if (!holds(post) || post.id !== idOf(post) || !post.tags.some(items => items.includes("x " + fingerprint(bytes)))) {
          throw new Error("Backup failed verification");
        }
        posts[lang] = post.content;
      }
      const image = await createImageBitmap(new Blob([bytes], { type: "image/png" }));
      if (image.width !== w || image.height !== h) throw new Error("Backup failed to open");
      return { posts, image };
    },
  };
}

function cloth(g, w, h) {
  const d = random(7240);
  g.fillStyle = colors(g.createLinearGradient(0, 0, w * 0.3, h), [[0, "#432d27"], [0.42, "#203637"], [1, "#071822"]]);
  g.fillRect(0, 0, w, h);
  glow(g, 0, h * 0.1, w * 0.88, "#ffe2a247");
  for (let i = 0; i < 690; i++) {
    const x = d() * w;
    line(g, [x, 0, x + h * 0.55, h], d() < 0.5 ? "#13141913" : "#b7a57708", 0.51 + d() ** 3 * 17);
  }
  for (let i = 0; i < 380; i++) {
    const x = d() * w, y = d() * h;
    oval(g, x, y, d() * 1.8, 0.78, "#ffe4b4aa");
  }
  tooth(g, w, h, 0.126);
}

export function printPhoto(film, words, saved) {
  const state = { broken: 0, brokenAt: Infinity, hashAt: Infinity, file: 0, show: 0, hash: 0, matched: 0 };
  const shot = print(film, "high-water", ({ c, w, h, tall, cache, t }) => {
    cache("walnut", (g) => cloth(g, w, h));
    windowLight(c, w, h, t);
    const de = words.language === "de";
    const text = saved.originals[words.language].content.split("\n");
    const { file, show, broken, hash, matched, image, received, expected } = state;
    const s = Math.min(1.48, h / (tall ? 1320 : 795), w / (tall ? 785 : 1170));
    const x = w / 2, y = h * 0.45;
    c.translate(x, y);
    c.scale(s, s);
    c.textAlign = "center";
    c.textBaseline = "middle";
    const start = tall ? -436 : -259;
    const yPhoto = tall ? -42 : 5;
    const xPhoto = tall ? 0 : mix(0, -235, smooth(hash));
    // The full-size negative opens over the empty frame, paper edge first.
    const size = (tall ? 677 : 646) * (1 + (isCalm ? 0 : 0.06 * show * (1 - smooth(hash))));
    const depth = size * 744 / 1296;
    const zoom = (isCalm ? 0 : 1 - file) * 0.045;
    c.save();
    const rise = isCalm ? 0 : smooth(t / 1.32);
    c.translate(xPhoto, yPhoto + (tall ? -52 : 0) + (isCalm ? 0 : 58 * (1 - rise)));
    c.rotate(-0.027 + zoom);
    c.save();
    c.shadowBlur = 34;
    c.shadowOffsetY = 17;
    c.shadowColor = "#040d12d7";
    c.fillStyle = "#f5ecd8";
    c.fillRect(-size * 0.5 - 16, -depth * 0.5 - 16, size + 32, depth + 89);
    c.restore();
    emptyFrame(c, size, depth, t, broken, film.time - state.brokenAt);
    c.font = "500 32px Plex Sans";
    c.fillStyle = "#ffdab3";
    c.fillText(de ? "Foto fehlt" : "Photo missing", 0, -38);
    c.save();
    c.globalAlpha = smooth(broken);
    c.font = "500 25px Plex Mono";
    c.fillText(text[1], 0, 31);
    c.restore();
    if (image && file > 0) {
      c.save();
      c.globalAlpha = smooth(file * 1.32);
      c.drawImage(image, -size / 2, -depth / 2, size, depth);
      const high = waterline(size, depth).tide - depth * .5;
      const loc = mix(-size * 0.18, size * 0.18, smooth(show));
      if (show > 0 && !isCalm) {
        c.globalAlpha *= Math.sin(show * Math.PI);
        glow(c, loc, high, 52, "#fff39bee");
        spark(c, loc, high, 12, "#fffbde");
      }
      c.restore();
    }
    c.fillStyle = "#273030";
    c.font = "500 34px Fraunces";
    c.fillText(text[0], 0, depth / 2 + 38, size);
    c.restore();
    c.font = "500 29px Plex Sans";
    c.fillStyle = "#ffedd3";
    c.fillText(image && file > 0.5 ? (de ? "Jonas’ Kopie" : "Jonas’s copy") : (de ? "Noras gesicherter Beitrag" : "Nora’s saved post"), xPhoto, start);
    if (hash > 0) {
      c.save();
      c.globalAlpha = smooth(hash);
      c.translate(tall ? 0 : 357, tall ? 218 : -100);
      for (let i = 0; i < 2; i++) {
        const dy = (tall ? 117 : 150) * i;
        c.fillStyle = "#ffead0";
        c.font = "500 29px Plex Sans";
        c.fillText(i ? (de ? "Aus der Datei" : "From the file") : (de ? "Im Beitrag" : "In the post"), 0, dy);
        c.fillStyle = "#bfe5d6";
        c.font = "500 " + (tall ? 32 : 30) + "px Plex Mono";
        const sample = short(i ? received : expected);
        c.fillText(sample, 0, dy + 45, 431);
        compareInk(c, Math.min(431, c.measureText(sample).width), dy + 45, film.time - state.hashAt - .68);
      }
      c.globalAlpha *= smooth(matched);
      c.fillStyle = "#ffda8b";
      c.font = "560 32px Plex Sans";
      c.fillText(saved.proof.match ? (de ? "✓  Derselbe Fingerabdruck" : "✓  Matching fingerprint") : (de ? "×  Abweichung" : "×  Different fingerprint"), 0, tall ? 236 : 282, 470);
      glow(c, 0, tall ? 236 : 282, 260, "#f7b76b26", "transparent", 108);
      c.restore();
    }
  });
  return { ...shot, state, move(name, seconds) {
    state[name + "At"] = film.time;
    return film.during(seconds, (k) => (state[name] = k));
  } };
}

// Back on the same table, open each item in turn. Neither needs a server.
export function openBackup(film, words, { posts, image }) {
  const state = { post: 0, picture: 0 };
  const sheet = print(film, "backup", ({ c, w, h, tall, cache, t }) => {
    cache("walnut", (g) => cloth(g, w, h));
    windowLight(c, w, h, t);
    const de = words.language === "de";
    const [title, address] = posts[words.language].split("\n");
    const scale = Math.min(1.48, h / (tall ? 1335 : 800), w / (tall ? 752 : 1240));
    c.translate(w * 0.5, h * 0.435);
    c.scale(scale, scale);
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.fillStyle = "#ffedd3";
    c.font = "500 40px Fraunces";
    c.fillText(de ? "Noras Sicherung" : "Nora’s backup", 0, tall ? -475 : -230);
    c.fillStyle = "#d8d1b3";
    c.font = "500 29px Plex Sans";
    c.fillText(de ? "Ohne Internet" : "Offline", 0, tall ? -421 : -178);
    const card = (which, amount, angle, draw) => {
      const k = smooth(amount);
      if (k <= 0) return;
      c.save();
      c.globalAlpha = k;
      c.translate(tall ? 0 : which ? 293 : -292, (tall ? which ? 212 : -176 : 60) + (isCalm ? 0 : 44 * (1 - k)));
      c.rotate(angle * (isCalm ? 1 : 1 + 1.5 * (1 - k)));
      c.save();
      c.shadowBlur = 34;
      c.shadowOffsetY = 17;
      c.shadowColor = "#040d12d7";
      c.fillStyle = "#f5ecd8";
      c.fillRect(-267, -169, 534, 338);
      c.restore();
      draw();
      c.font = "500 30px Plex Sans";
      c.fillStyle = "#273030";
      c.fillText(which ? (de ? "Bilddatei" : "Image file") : (de ? "Beitrag" : "Post"), 0, 130);
      c.restore();
    };
    card(false, state.post, -0.035, () => {
      c.fillStyle = "#273030";
      c.font = "500 39px Fraunces";
      c.fillText(title, 0, -57, 482);
      c.font = "500 24px Plex Mono";
      c.fillStyle = "#625b4b";
      c.fillText(address, 0, 0, 465);
      line(c, [-212, 90, 212, 90], "#ae957d99", 2);
    });
    card(true, state.picture, 0.043, () => {
      const width = Math.min(502, (249 * image.width) / image.height);
      const height = width * image.height / image.width;
      c.drawImage(image, -width * 0.5, -29 - height * 0.5, width, height);
    });
  });
  return { ...sheet, state, move: (name) => film.during(0.82, (k) => (state[name] = k)) };
}
