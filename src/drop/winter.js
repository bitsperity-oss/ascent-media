import { print, smooth } from "../../shared/together/print.js";
import { performanceOf } from "../../shared/together/typeset.js";
import { throughGlass } from "./frost.js";
import { moneyRoles } from "./market.js";

export async function seasons(film, words, teller, sound) {
  const state = {
    winter: 0, save: 0, spring: 0, pay: 0, convert: 0, calculate: 0, unit: 0, roles: 0,
    overlap: 0,
  };
  film.shop = state;
  const read = performanceOf(film, teller, words);
  const scene = print(film, "seasons", (frame) => {
    const de = words.language === "de";
    if (state.roles < 1) throughGlass(frame, state, de);
    if (state.roles > 0) moneyRoles(frame, state, de);
  });
  const progress = (name, seconds, ease = smooth) => film.during(seconds, (k) => (state[name] = ease(k)));
  const act = (name) => (film.state.act = name);
  await scene.fade(1, 1.2);
  film.state.inShop = true;
  await teller.tell("honest", { rest: 0.78 });
  act("winter");
  void sound.cue("winter");
  sound.mood("night", { open: 590, loud: 0.1, seconds: 2 });
  const young = read("young", [["Im Dorf", "Tomás"]]);
  await young.until(0, 0.65);
  await progress("winter", 4.6);
  await young.done;
  const save = read("save", [["legt Sats", "sets some sats"]]);
  await save.until(0);
  void sound.cue("token", { late: 1.65, pan: -0.18 });
  await progress("save", 3.7);
  await save.done;
  act("shop");
  const pay = read("bread", [["kleinen Laib", "small loaf"]]);
  await progress("spring", 2.2);
  await pay.until(0, 0.4);
  void sound.cue("crust", { level: 0.54, pan: 0.32 });
  await progress("pay", 1.45);
  await pay.done;
  const unit = read("unit", [["rechnet jedes", "converts"], ["Später", "Later"], ["Wieder dreitausend", "Three thousand again"], ["Recheneinheit", "unit of account"]]);
  await unit.until(0, 0.36);
  await progress("convert", Math.max(1.42, unit.times[1] - unit.times[0] - 1.1));
  await unit.until(1, 0.25);
  void sound.cue("page", { pan: 0.3 });
  await progress("calculate", Math.max(3.2, unit.times[2] - unit.times[1] + 0.46), (k) => k);
  await unit.until(2, 0.11);
  sound.note("glass", 74, { loud: 0.11, wet: 1.18 });
  await progress("unit", 0.72);
  await unit.done;
  act("roles");
  const roles = read("path", [["Reihenfolge", "different order"]]);
  void sound.air({ from: 450, to: 1500, loud: 0.07, seconds: 2.8 });
  await progress("roles", 3);
  await roles.until(0, 0.35);
  await progress("overlap", 2.05);
  await roles.done;
  film.state.inShop = false;
  await scene.fade(0, 1.42);
  scene.remove();
}
