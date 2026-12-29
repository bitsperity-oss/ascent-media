import { dissolve, illustration } from "../../shared/together/dissolve.js";
import { mix, smooth } from "../../shared/together/print.js";
import { opening } from "../../shared/together/star.js";
import { performanceOf } from "../../shared/together/typeset.js";
import { bench } from "./bench.js";
import { twoClocks } from "./clocks.js";
import { bitcoin, euros, saved, tools } from "./measure.js";

export function workbench({ film, sound, words, teller, state }) {
  const read = performanceOf(film, teller, words);
  const plate = (name, paint, model, opacity = 0) =>
    illustration(film, name, (frame, ink) => paint(frame, model, words.language === "de", ink), opacity);
  const draw = model => (key, to, seconds) => {
    const from = model[key];
    return film.during(seconds, k => { model[key] = mix(from, to, smooth(k)); });
  };

  async function purchase() {
    state.act = "bench";
    const s = film.bench = {
      case: "first", stroke: 0, hand: 0, evening: 0,
      tag: false, wage: false, moving: false, tools,
    };
    const to = draw(s);
    async function setHand(name, seconds) {
      s.case = name;
      s.moving = true;
      await Promise.all([
        to("hand", tools[name].minutes, seconds),
        to("evening", name === "dearer" ? 1 : 0, seconds),
      ]);
      s.moving = false;
    }
    const dial = plate("sundial", bench, s, 1);
    film.reading = true;
    teller.ready("opening", "tool", "price");
    void sound.cue("hours", { fade: 1.64 });
    // The light reaches the brass before the first shaving curls away.
    await opening(film, { hold: 0.39, seconds: 1.31, to: () => ({
      x: film.W * (film.isTall ? 0.5 : 0.29),
      y: film.H * (film.isTall ? 0.285 : 0.432),
      size: Math.min(film.W, film.H) * 0.043,
    }) });
    void sound.cue("shave", { level: 0.79, pan: -0.21 });
    void to("stroke", 1, 1.14);
    await Promise.all([setHand("first", 1.92), tell("opening", 0.61)]);

    const cost = read("tool", [["hundert", "hundred"], ["zwanzig", "twenty"]], 0.86);
    await cost.until(0, 0.14);
    s.tag = true;
    await cost.until(1, 0.21);
    s.wage = true;
    await cost.done;

    const change = read("price", [["hundertfünfundzwanzig", "hundred and twenty-five"]], 1.1);
    await change.until(0, 0.26);
    void sound.cue("token", { level: 0.54, pan: 0.28 });
    await setHand("dearer", 2.17);
    await change.done;
    const raise = read("raise", [["fünfundzwanzig", "twenty-five"]], 0.93);
    await raise.until(0, 0.29);
    await setHand("raise", 1.86);
    await raise.done;

    const old = read("past", [["Wer zahlt", "Who’s going"]], 0.94);
    await old.until(0, 0.25);
    s.case = "past";
    await old.done;
    // During the two consequences, replay the change in hours exactly
    // when it is mentioned. Keep the old 100 separate from a new wage.
    const inflation = read("inflation", [["Steigen", "When prices"], ["Und ihr", "And her savings"]], 0.91);
    await inflation.until(0, 0.15);
    await setHand("dearer", 1.66);
    await inflation.until(1, 0.18);
    s.case = "past";
    await inflation.done;
    return dial;
  }

  const tell = (key, rest) => teller.tell(key, { rest });

  async function savings(dial) {
    state.act = "savings";
    const s = film.clocks = {
      cash: 0, short: 0, work: 0, btc: 0, drop: 0, proceeds: 0,
      covered: 0, reserve: 0, delta: 0, euros, bitcoin, saved,
    };
    const to = draw(s);
    const pair = plate("twin", twoClocks, s);
    void sound.cue("paths", { level: 0.87, fade: 1.85 });
    // The brass rim comes to rest where the first comparison will appear.
    await dissolve(film, dial, pair, 1.21, { settleFirst: true });
    // Keep the workbench for the return after Ida makes her choice.
    dial.opacity(0);
    // Return to the five hours she actually put aside.
    Object.assign(film.bench, { case: "gift", hand: tools.first.minutes, evening: 0 });
    await tell("compare", 0.76);
    const held = read("euros", [["Fünfundzwanzig", "twenty-five"]], 0.82);
    await to("cash", 1, 0.64);
    await held.until(0, 0.29);
    await to("short", 1, 0.62);
    await held.done;
    void sound.cue("pendulum", { level: 0.88, fade: 1.54 });
    await Promise.all([tell("catchup", 1.16), to("work", 1, 2.17)]);

    state.act = "bitcoin";
    await Promise.all([tell("bitcoin", 0.6), to("btc", 1, 0.76)]);
    const limit = read("scarcity", [["Regeln", "rules"]], 0.66);
    await limit.until(0, 1.55);
    await to("drop", 1, 4.8);
    await limit.done;
    const growth = read("saving", [["hundertfünfzig", "hundred and fifty"]], 0.93);
    await growth.until(0, 0.29);
    s.proceeds = 1;
    await growth.done;

    state.act = "clocks";
    const goal = read("clocks", [["keine Minute", "No extra"], ["Und fünfundzwanzig", "And she has"]], 1.17);
    await goal.until(0, 0.38);
    await to("covered", 1, 0.65);
    await goal.until(1, 0.31);
    await to("reserve", 1, 0.68);
    await goal.done;

    const choice = read("choice", [["fünfundsiebzig", "seventy-five"]], 1.23);
    await choice.until(0, 0.51);
    await to("delta", 1, 0.85);
    await choice.done;

    state.act = "gift";
    dial.opacity(1);
    await dissolve(film, dial, pair, 1.42, { reverse: true, settleFirst: true });
    pair.remove();
    await tell("gift", 1.68);
    return dial;
  }

  return async () => savings(await purchase());
}
