import { isCalm, print, smooth } from "../../shared/together/print.js";
import { performanceOf } from "../../shared/together/typeset.js";
import { evidence } from "./survey.js";
import { drafts } from "./drafts.js";

export function cuts(film, sound, words, teller, delivery) {
  const say = performanceOf(film, teller, words);
  const scene = film.review = {
    versions: delivery.versions,
    zoom: 0, circle: 0, known: 0,
    reference: 0, proposal: 0, draw: 0, space: 0, stroke: 0, photo: 0, match: 0, accept: 0, first: 0,
  };
  const grow = (name, seconds) => film.during(seconds, k => (scene[name] = smooth(k)));
  const cue = (name, level, more) => void sound.cue(name, { level, ...more });
  async function insert(label, paint, show) {
    const shot = print(film, label, frame => paint(frame, scene, words.language === "de"));
    await shot.fade(1, 0.81);
    film.reading = true;
    await show();
    film.reading = false;
    await shot.fade(0, 0.84);
    shot.remove();
  }
  return {
    witness() {
      cue("stream", 0.56, { duration: 10, fade: 1.65 });
      return insert("river", evidence, async () => {
        const river = say("river", [["Siehst du", "See the"], ["Streifen", "band"], ["Bis hierher", "how high"]], 1.24);
        await river.until(0, 0.61);
        await grow("zoom", 1.45);
        await river.until(1);
        cue("nib", 0.6, { duration: 0.77 });
        await grow("circle", 0.77);
        await river.until(2);
        await grow("known", 0.74);
        await river.done;
      });
    },
    compare() {
      teller.noSteps();
      cue("three-hands", 0.96);
      return insert("versions", drafts, async () => {
        const [first, second] = delivery.versions;
        if (delivery.check(first) || first === second) throw new Error("The film needs one incomplete submission");
        const send = say("deliver", [["Vergleich", "Compare"]], 1.62);
        cue("page", 0.56);
        await grow("proposal", 0.85);
        await send.until(0, 0.35);
        await grow("reference", 0.74);
        await send.done;
        const request = say("request", [["Kannst du", "Can you"], ["wie hoch", "how high"]], 0.52);
        await request.until(0, 0.2);
        await grow("photo", 1.18);
        await request.until(1, 0.22);
        cue("nib", 0.6, { duration: 0.66 });
        await grow("match", 0.78);
        await request.done;
        const change = say("revise", [["Foto", "photo"], ["sieht Nora", "first time"]], 0.94);
        await change.until(0, 0.72);
        await grow("stroke", isCalm ? 0.33 : 0.87);
        cue("nib", 0.76);
        await grow("draw", 1.52);
        await change.until(1, 0.42);
        await grow("space", 0.84);
        await change.done;
        const both = say("version", [["Genau den", "That’s the one"]], 1.36);
        cue("page", 0.52);
        await grow("first", 0.85);
        await both.until(0);
        delivery.approve(second);
        if (!delivery.ready(second) || delivery.ready(first)) throw new Error("Incorrect revision");
        await grow("accept", 0.74);
        await both.done;
      });
    },
  };
}
