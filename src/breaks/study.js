// Shots on the treasurer's desk are timed to the spoken take. The fair
// stays in place behind them so the return is to the very same winter.
import { dissolve, illustration } from "../../shared/together/dissolve.js";
import { mix, smooth } from "../../shared/together/print.js";
import { performanceOf } from "../../shared/together/typeset.js";
import { counter, notes, till } from "./counter.js";
import { workshop, blueprint } from "./timber.js";
import { ownership } from "./valley.js";

const scenes = {
  counter: {
    draw: counter, frames: "price sales stove air flour extra purse fifth demand",
    async perform({ say, grow, cue }) {
      const first = say("yesterday", [["Zehn Euro", "Ten euros"], ["Tausend Euro", "A thousand euros"]]);
      await first.until(0, 0.25);
      await grow("price", 0.62);
      await first.until(1, 0.28);
      cue("drawer", { level: 0.52 });
      await grow("sales", 0.66);
      await first.done;
      const oven = say("oven", [["Ofen", "oven"], ["mehr Mehl", "more flour"], ["hundertfünf", "a hundred and"]]);
      await oven.until(0, 1.24);
      await grow("stove", 0.91);
      void grow("air", 0.9);
      void grow("price", 0.6, 0);
      void grow("sales", 0.6, 0);
      await oven.until(1, 0.66);
      await grow("flour", 0.56);
      await oven.until(2, 1.6);
      await grow("stove", 0.7, 0);
      cue("crust", { level: 0.5 });
      await grow("extra", 1.7);
      await oven.done;
      const sold = say("sold", [["Acht Euro", "Eight euros"], ["tausend Euro", "thousand euros"], ["Ida", "Ida"]]);
      await sold.until(0, 0.33);
      await grow("price", 0.66);
      await sold.until(1, 0.41);
      cue("drawer", { level: 0.52 });
      await grow("sales", 0.6);
      await sold.until(2, 0.36);
      await grow("purse", 0.78);
      cue("crust", { level: 0.54, pan: 0.23 });
      await grow("fifth", 1.2);
      await sold.done;
      const slow = say("shock", [["alten Ofen", "old oven"], ["acht Euro", "eight euros"]]);
      await Promise.all(["price", "sales", "extra"].map(k => grow(k, 0.1, 0)));
      await grow("demand", 0.1);
      await slow.until(0, 0.82);
      await grow("purse", 0.83, 0);
      await slow.until(1, 0.35);
      await grow("price", 0.6);
      await slow.done;
      const turn = say("turn", [["andere Seite", "other side"], ["achthundert", "eight hundred"]], 1.55);
      await grow("purse", 0.66);
      await turn.until(0, 0.32);
      await grow("purse", 0.88, 0);
      await turn.until(1, 0.35);
      cue("drawer", { level: 0.66 });
      await grow("sales", 0.77);
      await turn.done;
    },
  },
  till: {
    draw: till, frames: "fixed due first before short",
    async perform({ say, grow, cue }) {
      cue("page", { level: 0.6 });
      const bills = say("cost", [["Siebenhundert", "Seven hundred"], ["Hundert gehen", "Another hundred"]]);
      await bills.until(0, 0.35);
      cue("nib", { duration: 1.43 });
      await grow("fixed", 0.76);
      await bills.until(1, 0.23);
      await grow("due", 0.72);
      await bills.done;
      const rest = say("short", [["hundertfünfzig", "hundred and fifty"], ["noch fünfzig", "just fifty"], ["Hälfte", "short by"]], 1.6);
      await rest.until(0, 0.89);
      await grow("first", 0.73);
      await rest.until(1, 0.38);
      await grow("before", 0.7);
      await rest.until(2, 0.38);
      cue("wood", { level: 0.7, pan: 0.22 });
      await grow("short", 0.55);
      await rest.done;
    },
  },
  workshop: {
    draw: workshop, frames: "jobs monday friday machine sold rise flip cantillon credit keys available",
    async perform({ say, grow, cue, sound }) {
      cue("workshops");
      const jobs = say("early", [
        ["Gleiche Arbeit", "same work"], ["Montag", "Monday"], ["Freitag", "Friday"],
      ]);
      await jobs.until(0, 0.42);
      cue("hammer", { level: 0.61, pan: -0.34 });
      await grow("jobs", 1.1);
      await jobs.until(1, 0.5);
      cue("page", { pan: -0.38, level: 0.76 });
      await grow("monday", 0.75);
      await jobs.until(2, 0.48);
      cue("page", { pan: 0.38, level: 0.76 });
      await grow("friday", 0.74);
      await jobs.done;
      const price = say("late", [["hundert", "hundred"], ["Am Freitag", "Friday price"]], 1.36);
      await grow("machine", 0.94);
      await price.until(0, 0.22);
      cue("wood", { pan: -0.31, late: 0.98, level: 0.7 });
      await grow("sold", 1.48);
      await price.until(1, 0.15);
      await grow("rise", 1.96);
      await price.done;
      const again = say("reverse", [["tauschen", "change"]], 0.64);
      await Promise.all([grow("rise", 0.87, 0), grow("sold", 1.09, 0)]);
      await again.until(0, 0.4);
      cue("page", { level: 0.62 });
      await grow("flip", 1.69);
      await again.done;
      // The room on the right gets the very same lathe. Leave a beat
      // before explaining who could still afford to buy it.
      cue("wood", { pan: 0.31, late: 0.93, level: 0.7 });
      await grow("sold", 1.46);
      const result = say("result", [["Beide", "Both"]], 1.1);
      await result.until(0, 0.62);
      await grow("rise", 1.35);
      await result.done;
      sound.mood("night", { open: 790, loud: 0.19, seconds: 2.4 });
      const meaning = say("cantillon", [["Cantillon", "Cantillon"]]);
      await meaning.until(0, 1.25);
      await grow("cantillon", 1.21);
      await meaning.done;
      const both = say("reply", [["Preis", "price"]], 1.68);
      await both.until(0, 0.55);
      cue("hammer", { level: 0.68, pan: -0.26 });
      await grow("available", 2.32);
      await both.done;
    },
  },
  beam: {
    draw: blueprint, frames: "left right gaps wood trace delay place",
    async perform({ say, grow, cue }) {
      const rate = say("rate", [["Schuppen", "shed"], ["Steg", "footbridge"]]);
      await rate.until(0, 3.28);
      cue("nib", { pan: -0.31 });
      void grow("left", 3.46);
      await rate.until(1, 2.45);
      cue("nib", { pan: 0.31, level: 0.63 });
      await grow("right", 3.32);
      await rate.done;
      const beam = say("beam", [["Ein einziger", "single beam"]], 1.19);
      await grow("gaps", 0.83);
      await beam.until(0, 0.44);
      cue("wood", { late: 0.39, level: 0.88 });
      await grow("wood", 0.95);
      await grow("trace", 1.56);
      await beam.done;
      const choice = say("save", [["Schuppen", "shed"], ["Steg", "footbridge"]]);
      await choice.until(0, 0.38);
      await grow("delay", 0.87);
      await choice.until(1, 1.22);
      cue("wood", { late: 1.38, pan: 0.31, level: 0.55 });
      await grow("place", 1.48);
      await choice.done;
    },
  },
  notes: {
    draw: notes, frames: "ten extra exchange eleventh seal empty unpaid",
    async perform({ say, grow, cue }) {
      cue("page", { level: 0.77 });
      const gold = say("vault", [["zehn Scheine", "ten notes"]]);
      await gold.until(0, 0.47);
      cue("nib", { duration: 1.96, pan: 0.27 });
      await grow("ten", 1.8);
      await gold.done;
      const print = say("print", [], 1.34);
      cue("nib", { duration: 2, pan: 0.27 });
      await grow("extra", 2);
      await print.done;
      const next = say("eleven", [["einlösen", "at once"], ["Elfte", "eleventh"]], 1.32);
      await next.until(0, 0.65);
      cue("token", { level: 0.56 });
      await grow("exchange", 3.78);
      await next.until(1, 0.49);
      cue("drawer", { level: 0.5 });
      await grow("eleventh", 0.84);
      await next.done;
      // The note is genuine. Only after the question do we show
      // what happens to it. A refused claim remains outstanding.
      const last = say("promise", [["echt", "genuine"], ["leer", "empty"], ["Versprechen", "promise"]]);
      await last.until(0, 0.43);
      await grow("seal", 0.95);
      await last.until(1, 0.39);
      await grow("empty", 1.18);
      await last.until(2, 0.34);
      await grow("unpaid", 1.27);
      await last.done;
    },
  },
  ownership: {
    draw: ownership, frames: "distant fifth saving",
    async perform({ say, grow, cue }) {
      const fifth = say("productivity", [["mehr herstellen", "more goods"]], 1.16);
      await fifth.until(0, 0.52);
      await grow("distant", 4.29);
      await fifth.done;
      const share = say("share", [["fünftes Brot", "fifth loaf"]], 1.35);
      await share.until(0, 0.85);
      cue("crust", { level: 0.65, pan: 0.23 });
      await Promise.all([grow("saving", 0.7), grow("fifth", 1.21)]);
      await share.done;
    },
  },
};

export async function study(names, { film, sound, teller, words, here }) {
  const read = performanceOf(film, teller, words);
  const say = (key, cues, rest) => {
    here(key);
    return read(key, cues, rest);
  };
  const cue = (name, settings) => void sound.cue(name, settings);
  sound.mood("night", { loud: 0.128, open: 680, seconds: 1.6 });
  let before;
  for (const name of names) {
    const { draw, frames, perform } = scenes[name];
    const state = Object.fromEntries(frames.split(" ").map((frame) => [frame, 0]));
    film.detail = state;
    const shot = illustration(film, name, (frame, ink) => draw(frame, state, words.language === "de", ink));
    if (before) await dissolve(film, before, shot, 1.1);
    else await shot.fade(1, 0.91);
    before?.remove();
    film.reading = true;
    const grow = (property, seconds, end = 1) => {
      const start = state[property];
      return film.during(seconds, (v) => (state[property] = mix(start, end, smooth(v))));
    };
    await perform({ say, grow, cue, sound });
    before = shot;
  }
  film.reading = false;
  await before.fade(0, 0.87);
  before.remove();
}
