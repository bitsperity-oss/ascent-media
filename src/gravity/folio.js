// Illustrated summaries of a fictional Horizon project. Labels, texture,
// spoken deal and signatures all use the same local edition of the story.
import { colors, glow, line, oval, spark, tooth } from "../../shared/together/print.js";
import { spoken } from "./words.js";

// The brief names the question. The offer introduces the deadline.
// Put the fee on the agreement, when the narrator explains a sat.
const days = { de: "21 Tage", en: "21 days" };
const fee = language => spoken[language].money[0] + " (Bitcoin) · " + days[language];
const edition = {
  de: {
    idea: ["Idee", "Ein Steg über die Schlucht", "Nora Lind", "Zu Fuß in einer Minute zur Backstube"],
    job: ["Auftrag", "Digitales Modell des Stegs", "Wie viel Platz bleibt?", "Seitenansicht · Maße · letztes Hochwasser"],
    offer: ["Angebot", "Mira Aydın", days.de, "Digitales Modell des Stegs"],
    contract: ["Vereinbarung", "Digitales Modell des Stegs", "Nora  ×  Mira", fee("de")],
    rated: ["Noras Bewertung", "Mira Aydın", "Positiv", "Auf meine Bitte hat Mira den Pegel der Flut ergänzt."],
  },
  en: {
    idea: ["Idea", "A bridge across the gorge", "Nora Lind", "A one-minute walk to the bakery"],
    job: ["Job", "A digital bridge model", "How much room is left?", "Side view · Dimensions · Last flood level"],
    offer: ["Offer", "Mira Aydın", days.en, "A digital bridge model"],
    contract: ["Agreement", "A digital bridge model", "Nora  ×  Mira", fee("en")],
    rated: ["Nora’s review", "Mira Aydın", "Positive", "Mira added the flood level when I asked."],
  },
};
export const posting = (language) => edition[language].job.slice(1).join(" · ");
export const terms = (language) => [posting(language), edition[language].contract[3]].join(" · ");

export function sheetFor(key, language, tall) {
  const [chapter, heading, value, note] = edition[language][key];
  const canvas = document.createElement("canvas");
  const w = canvas.width = tall ? 896 : 1280;
  const h = canvas.height = 658;
  const c = canvas.getContext("2d");
  c.fillStyle = colors(c.createLinearGradient(0, 0, w * 0.79, h), [[0, "#102731"], [0.7, "#15242c"], [1, "#352829"]]);
  c.fillRect(0, 0, w, h);
  glow(c, w * 0.82, h * 0.56, 440, "#eb985018", "#57350f00");
  const sun = "#f3b979", warm = "#fff1d4", pale = "#bdd6cf";
  const x = tall ? 45 : 64;
  const width = w - x * 2;
  const signed = key === "contract";
  // A cutaway of the same model on each piece of paper. Hollow rivets,
  // both abutments and the previous water level are visible in the paper.
  c.save();
  c.translate(w * 0.72, 432);
  c.rotate(-0.15);
  c.scale(tall ? 0.7 : 1, 1);
  c.globalAlpha = signed ? 0.1 : 0.25;
  for (let i = -10; i <= 12; i++) {
    line(c, [i * 51, -200, i * 51, 365], "#cdb98b40");
    line(c, [-500, i * 51, 600, i * 51], "#cdb98b3b");
  }
  for (let j = 0; j < 11; j++) {
    const rough = [];
    for (let x = -418; x < 640; x += 16) rough.push(x, 101 + 20 * j + Math.sin(x / 39 + j * 0.25) * 9 + Math.cos(x / 96) * 9);
    line(c, rough, "#a3f5e493", 2);
  }
  for (let i = 0; i < 10; i++) {
    const a = i * 73 - 308, b = a + 73;
    const y = 31 - Math.sin(Math.PI * i / 10) * 32;
    const Y = 31 - Math.sin(Math.PI * (i + 1) / 10) * 32;
    line(c, [a, y, a, y - 70, b, Y - 70, b, Y, a, y, b, Y - 70], sun, 4);
    oval(c, a, y + 1, 7, 7, warm);
  }
  c.setLineDash([14, 11]);
  line(c, [-398, 77, 530, 77], "#b6fff1", 3);
  c.restore();
  tooth(c, w, h, 0.04);
  line(c, [x, 137, w - x, 137], "#f4d19760", 1.6);
  const label = (text, y, font, ink, x0 = x, span = width) => {
    c.font = font;
    c.fillStyle = ink;
    if (c.measureText(text).width > span) {
      const size = Number(font.match(/([0-9]+)px/)[1]);
      c.font = font.replace(size + "px", Math.floor(size * span / c.measureText(text).width) + "px");
    }
    c.fillText(text, x0, y);
  };
  spark(c, x + 17, 81, 19, sun);
  label("Horizon", 98, "490 47px Fraunces", sun, x + 55, 246);
  c.textAlign = "right";
  label(chapter, 96, "550 40px Plex Sans", pale, w - x, width - 260);
  c.textAlign = "left";
  label(heading, 259, "465 79px Fraunces", warm);
  if (signed) {
    label(note, 588, "500 46px Plex Sans", sun);
  } else {
    label(value, 433, "530 80px Plex Sans", sun);
    label(note, 559, "500 46px Plex Sans", warm);
  }
  return canvas;
}
