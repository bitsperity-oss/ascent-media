// The value of yesterday’s work. A carpenter’s plane, two clocks and
// the morning when the valley first takes a shorter way across the river.
import { clamp, createFilm, follow, isCalm, mix, smooth, smoother } from "../../shared/together/film.js";
import { createCrowd } from "../../shared/together/people.js";
import { sound } from "../../shared/together/sound.js";
import { print } from "../../shared/together/print.js";
import { performanceOf } from "../../shared/together/typeset.js";
import { createTeller } from "../../shared/together/tell.js";
import { createWords } from "../../shared/together/words.js";
import { createValley, heightAt, makeMeadow, THREE } from "../../shared/together/valley.js";
import { compare } from "../gravity/survey.js";
import { makeBirds, makeSmoke, makeStorks } from "./air.js";
import { light, makeDay, missing, NOTCH } from "./day.js";
import { makeHill, NEAR } from "./hill.js";
import { clay, flame, sparks } from "./kit.js";
import { label, layLabels, over, quiet, relabel } from "./labels.js";
import { makeBeach } from "./places/beach.js";
import { along, deck, LONG, makeGorge } from "./places/gorge.js";
import * as score from "./score.js";
import { workbench } from "./time.js";
import { paths } from "./paths.js";
import { createWarm, pause, secondsFor, wait } from "./slowly.js";
import times from "./voice.json";
import { WORDS } from "./words.js";

const $ = (id) => document.getElementById(id);
const isSmall = Math.min(innerWidth, innerHeight) < 500;
const valley = await createValley({ canvas: $("valley") });
const { camera, scene, world, spread } = valley;
// Everybody with a real body who is no friend: first those on the hill, then some who are lent to the bridge.
const LENT = 22;
const crowd = createCrowd({ count: NEAR + LENT, seed: 5, light: 0 });
crowd.group.traverse((one) => one.layers.set(1));
scene.add(crowd.group);
const lend = (i, to) => i < LENT && crowd.set(NEAR + i, to);
const goOut = wait();
await pause(0);
const meadow = makeMeadow();
scene.add(meadow);
const state = { act: "begin", beat: "", isOver: false };
const film = createFilm({ step, draw, resize, highest: 1.5 });
const day = makeDay(valley, { meadow });
const warm = createWarm({ valley, day, THREE });
// Who casts a shadow in the morning
const isCaster = (mesh) => mesh.isMesh && (mesh.material === clay() || mesh.isSkinnedMesh || (mesh.customDepthMaterial && !mesh.material.transparent));
await warm.passes();
await warm.show(scene, (mesh) => crowd.group === mesh.parent && isCaster(mesh));
await pause();
const hill = await makeHill(valley, crowd, film.isTall);
await warm.show(hill.group, isCaster);
const words = createWords(film, sound, WORDS, () => queueMicrotask(again));
const teller = createTeller(film, sound, words, times);
const measure = workbench({ film, sound, words, teller, state });
const read = performanceOf(film, teller, words);
const route = paths({ film, sound, words, teller, state });
/** Begins a line. `over` is kept when it is said, at("name") when the narrator comes to that word of it, or so many seconds before. */
function say(key, rest) {
  const from = film.time;
  const at = Object.fromEntries(Object.entries(words.of("cues")[key]).map(([name, phrase]) => [name, teller.at(key, phrase)]));
  return {
    over: teller.tell(key, { rest }),
    at: (name, early = 0) => film.wait(Math.max(0, from + at[name] - early - film.time)),
  };
}

// ------------------------------------------------------------------------------------------------ what stands in the valley

await pause();
const smoke = makeSmoke();
const storks = makeStorks();
const starlings = makeBirds({ many: isSmall ? 150 : 340, at: [62, 101, 520], wide: 72, high: 26, wing: 0.95, beat: 15, speed: 21, glide: 0.75, seed: 4 });
const gulls = makeBirds({ many: 26, at: [-60, 15, 60], wide: 60, high: 20, wing: 0.72, beat: 5.5, speed: 9, glide: 0.95, tint: [0.72, 0.72, 0.74], seed: 9, body: 0.8 });
scene.add(smoke, storks.group, starlings, gulls);
const places = {};
for (const make of [() => makeGorge(words), () => makeBeach(words)]) {
  await pause();
  const some = [await make()].flat();
  scene.add(some[0].group);
  await warm.show(some[0].group, isCaster);
  for (const place of some) places[place.name] = place;
}
const { table, bridge, beach } = places;
/** The lanterns of those on the bridge, as bright as they were at night. */
const carried = sparks(valley, bridge.walkers.length);
await warm.show(storks.group, isCaster);
await warm.show(scene);
if (isSmall) valley.lens.bloom = 0.19;
{
  // No tree of the valley grows where one stands to look, or through something that was built since.
  const { spot } = valley.parts.trees.geometry.attributes;
  const free = [[-26, -364, 18], [-30, -384, 15], [-28, -408, 17], [-30, -432, 16], [-14, -454, 16], [-46, -398, 12], [-12, -426, 18], [-14, -474, 20], [-26, -470, 14], [-66, -432, 14], [-84, -430, 14], [-100, -424, 13], [-160, -108, 24], [553, -1286, 40], [530, -1300, 30], [316, 84, 30], [-104, -150, 14], [-68, -246, 16], [-38, -1062, 22], [-30, -1085, 20]];
  for (let i = 0; i < spot.count; i++) if (free.some(([x, z, r]) => Math.hypot(spot.getX(i) - x, spot.getZ(i) - z) < r)) spot.setW(i, 0);
  spot.needsUpdate = true;
}

// ------------------------------------------------------------------------------------------------ camera

const n0 = hill.seat;
/** eye, where it looks, how wide. The second one is for a phone held upright. */
const SHOTS = {
  evening: [[21, 101.6, 685, 6, 96, 0, 40], [20.4, 102.4, 688, 6, 72, 0, 54]],
  toSun: [[21.4, 99.4, 682, 74, 128, 0, 41], [20.6, 100.2, 684, 96, 132, 0, 52]],
  whole: [[22.4, 97.6, 678.4, 92, 122, 0, 42], [20.9, 98.6, 680, 112, 128, 0, 56]],
  nora: [[n0.x - 2.05, n0.y + 0.62, n0.z + 0.42, n0.x + 0.5, n0.y + 0.44, n0.z - 0.55, 37], [n0.x - 2.1, n0.y + 0.62, n0.z + 0.5, n0.x + 0.12, n0.y + 0.36, n0.z - 0.12, 50]],
  rising: [[-4, 236, 60, -20, 60, -700, 56], [-6, 250, 120, -30, 40, -700, 66]],
  above: [[14, 164, 590, 4, 40, -60, 50], [16, 190, 640, 0, 30, -60, 62]],
};
const p3 = new THREE.Vector3();
const view = [...SHOTS.evening[0]];
const parallax = { x: 0, y: 0, wx: 0, wy: 0 };
let shot = "evening";
let flying = 0;
let drift = [0, 0, 0];
let drifted = 0;
/** A phone on its side: the words take more of the height, so what matters stands higher. */
const isLow = () => !film.isTall && film.H < 500;
/** "place" or "place.other" for the second look at it. */
function shotOf(name) {
  if (name === "last") return lastShot();
  const [place, other = "shots"] = name.split(".");
  const all = SHOTS[name] ?? places[place][other];
  return (isLow() && all[2]) || all[film.isTall ? 1 : 0];
}
function cutTo(name) {
  flying++;
  shot = name;
  drift = places[name.split(".")[0]]?.drift ?? [0, 0, 0];
  drifted = 0;
  shotOf(name).forEach((n, i) => (view[i] = n));
}
async function dip(change, seconds = 0.42) {
  await film.during(seconds, (k) => (valley.lens.dark = Math.max(valley.lens.dark, smooth(k))));
  change();
  void film.during(seconds * 1.3, (k) => (valley.lens.dark = 1 - smooth(k)));
}
async function fly(name, seconds, ease = smoother) {
  if (isCalm) return dip(() => cutTo(name), 0.7);
  const mine = ++flying;
  const from = [...view];
  shot = name;
  drift = [0, 0, 0];
  drifted = 0;
  await film.during(seconds, (k) => {
    if (mine !== flying) return;
    const to = shotOf(name);
    const e = ease(k);
    // Up over the hill a little on the way, never through it
    const high = Math.sin(e * Math.PI) * Math.min(26, Math.hypot(to[0] - from[0], to[2] - from[2]) * 0.05);
    to.forEach((n, i) => (view[i] = mix(from[i], n, e) + (i === 1 ? high : 0)));
  });
}
/** The last picture: the sun stands exactly where the star stands in every other film, at 50 % and 42 %. */
function lastShot() {
  const [x, y, z, , , , fov] = SHOTS.whole[film.isTall ? 1 : 0];
  const { az, el } = go;
  const tilt = el - Math.atan(0.16 * Math.tan((fov * Math.PI) / 360));
  return [x, y, z, x + Math.sin(az) * Math.cos(tilt) * 700, y + Math.sin(tilt) * 700, z - Math.cos(az) * Math.cos(tilt) * 700, fov];
}
function look(dt, time) {
  parallax.x = follow(parallax.x, parallax.wx, dt, 2);
  parallax.y = follow(parallax.y, parallax.wy, dt, 2);
  drifted += dt;
  const far = Math.min(700, Math.hypot(view[0] - view[3], view[2] - view[5]));
  const calm = isCalm ? 0 : 1;
  const k = (drifted / 11) * calm;
  const near = clamp(far / 300, 0.05, 1);
  camera.position.set(view[0] + drift[0] * k + (parallax.x * 0.9 + Math.sin(time * 0.21) * 0.5) * calm * mix(0.06, 1, near), view[1] + drift[1] * k + (Math.sin(time * 0.17 + 1) * 0.3 - parallax.y * 0.35) * calm * mix(0.05, 1, near), view[2] + drift[2] * k);
  p3.set(view[3] + drift[0] * k * 0.3 + parallax.x * far * 0.02 * calm, view[4] - parallax.y * far * 0.011 * calm, view[5]);
  camera.lookAt(p3);
  camera.fov = view[6];
  camera.updateProjectionMatrix();
  camera.updateMatrixWorld();
}

addEventListener("pointermove", (event) => {
  if (event.pointerType !== "mouse") return;
  parallax.wx = (event.clientX / innerWidth) * 2 - 1;
  parallax.wy = (event.clientY / innerHeight) * 2 - 1;
});

// ------------------------------------------------------------------------------------------------ light

/** What is on its way to its value by itself. */
const go = { gold: 1, air: 1, people: 0.42, tone: 0, az: NOTCH, el: -0.12, reach: -400, strong: 1, mist: 1, exposure: 1, glassy: 0, clear: 0.5, wide: 0.99994, lamp: 1, given: 0, bridge: 0, shown: 0 };
let here; // the place one looks at, nothing on the hill
/** How high the shadow of the mountains stands over a spot. */
function shadowOver(x, z, az, el) {
  let high = -1e9;
  const [dx, dz, up] = [Math.sin(az), -Math.cos(az), Math.tan(el)];
  for (let d = 40; d < 3800; d *= 1.045) high = Math.max(high, heightAt(x + dx * d, z + dz * d) - d * up);
  return high;
}
let lit = 0;
let litFor = 0;
function shine(dt) {
  if (here) {
    // The sun goes on rising while one is looking.
    here.k = Math.min(1, here.k + dt * 0.07);
    go.az = here.sun.az;
    go.el = here.sun.el;
    go.reach = here.need + 20;
    go.tone = here.tone + 0.4 * here.k;
  }
  day.set({ tone: go.tone, az: go.az, el: go.el, reach: go.reach, strong: here ? 1 : go.strong, mist: (here?.mist ?? 1) * go.mist, glowAz: here ? go.az : NOTCH });
  world.glow.value.multiplyScalar(go.gold);
  world.haze.value *= go.air;
  day.people = go.people;
  light.glassy.value = 0;
  light.clear.value = here === beach ? 1 : 0.5;
  light.sunWide.value = go.wide;
  valley.lens.exposure = here?.exposure ?? go.exposure;
  valley.lamp = here ? 0 : go.lamp;
  starlings.visible = starlings.userData.uniforms.rise.value > 0;
  // By day nobody sees a lantern any more, and the windows go out.
  valley.points.lanterns.value = valley.points.windows.value = 1 - smooth((go.tone - 0.9) / 1.0) * (light.parts.value.w > 0.5 && !here ? 0.35 : 1);
  valley.parts.crowd.visible = !here;
  // The people made of another material are asked by hand whether the sun has reached them.
  if ((litFor -= dt) < 0) {
    litFor = 0.12;
    const over_ = here ? 0 : shadowOver(19, 664, go.az, go.el);
    lit = here ? 1 : light.parts.value.w > 0.5 ? 0 : smooth(clamp((95 + go.reach - over_ + 6) / 11));
  }
  day.hill = follow(day.hill, lit, dt, 6);
  flame.value = mix(1, 0.4, light.day.value);
}
const setFocus = ({ x, y, z, wide, deep, tall }) => Object.assign(day.focus, { x, y, z, wide, deep, tall, isNew: true });
const ON_HILL = { x: 18, y: 95, z: 655, wide: 46, deep: 900 };
const OVER_ALL = { x: -40, y: 50, z: -120, wide: 330, deep: 1300 };

/** Goes to a place: everything that belongs only to others is hidden. */
function enter(name, focus = ON_HILL) {
  here = places[name];
  hill.group.visible = meadow.visible = !here;
  hill.flames.points.visible = !here;
  for (const one of Object.values(places)) one.group.visible = here ? one.group === here.group : one.far === true && !isSmall;
  // Before it is told, nobody sees from the hill that the bridge stands.
  bridge.stand(go.bridge > 0);
  smoke.visible = go.tone > 0.5 || Boolean(here);
  storks.group.visible = !here && go.tone > 1;
  gulls.visible = here ? here === beach : go.tone > 1;
  carried.points.visible = here === bridge;
  // From above one would see where the high grass ends.
  for (const one of Object.values(places)) one.group.traverse((mesh) => mesh.userData.isTuft && (mesh.visible = Boolean(here)));
  for (let i = 0; i < LENT; i++) lend(i, { y: -500, walk: 0, light: 0 });
  gulls.userData.uniforms.middle.value.set(...(here === beach ? [322, 14, 92] : [-60, 24, 120]));
  if (!here) return setFocus(focus);
  here.k = 0;
  here.need = shadowOver(here.focus.x, here.focus.z, here.sun.az, here.sun.el) - here.focus.y;
  here.enter?.();
  setFocus(here.focus);
  for (let i = 0; i < 14; i++) for (const one of here.persons) one.update(0.1);
}
/** Those who cross the bridge, from both sides at once. In the middle they go round the two who stand there. */
function cross(dt) {
  bridge.walkers.forEach((one, i) => {
    one.t += (one.way * one.speed * dt) / LONG;
    if (one.t > 1.05) one.t = -0.05;
    if (one.t < -0.05) one.t = 1.05;
    const at = deck(one.t, one.side);
    lend(i, { x: at.x, y: state.act === "nobody" ? -500 : at.y, z: at.z, turn: along(one.way), walk: one.speed, light: go.given });
    carried.set(i, at.x, at.y + 1.05, at.z, here === bridge ? go.shown * 1.5 : 0, 3.4);
  });
}

// ------------------------------------------------------------------------------------------------ every step

function step(dt, time) {
  if (film.reading) return;
  valley.step(dt);
  day.isStill = state.act === "begin";
  shine(dt);
  look(dt, time);
  hill.glow = 1 - smooth((go.tone - 0.7) / 1.3);
  hill.given = go.given;
  hill.step(dt, time);
  if (go.bridge && (here === bridge || !here)) cross(dt);
  if (here) {
    for (const person of here.persons) person.update(dt);
    here.step?.(dt, time, here.k, isCalm);
  }
  crowd.update(dt);
  if (storks.group.visible) storks.step(dt, time);
  score.step(dt);
  layLabels(film, valley.lens.dark);
}
function draw(dt) {
  if (film.reading || film.isBlind) return;
  day.draw();
  valley.draw(dt);
}
/** A slow card begins with fewer pixels. The clock of the film would find that out as well, but only while the star is already flying. */
let fewer = 1;
let sized;
function resize({ W, H, ratio }) {
  const next = { W, H, ratio: Math.max(Math.min(0.6, ratio), ratio * fewer) };
  // Making all pictures anew takes time, so not for the same size.
  if (sized !== (sized = Object.values(next).join())) valley.resize(next);
  if (state.act !== "begin") shotOf(shot).forEach((n, i) => (view[i] = n));
}
const { sharpen } = film;
/** For the tour and the preview: every pixel that is asked for. */
film.sharpen = (to) => {
  fewer = 1;
  sharpen(to);
};
/** Everything that is written in the picture, once more in another language. */
function again() {
  if (!beach) return;
  for (const one of Object.values(places)) one.again?.();
  relabel();
}
function sunAt() {
  const s = world.sunTo.value;
  const at = valley.project(camera.position.x + s.x * 5000, camera.position.y + s.y * 5000, camera.position.z + s.z * 5000);
  return { ...at, size: Math.min(film.W, film.H) * 0.3 };
}

// ------------------------------------------------------------------------------------------------ the film

const of = (key) => Object.assign(() => words.of("label")[key], { key });
const place = (name, change = () => {}) => dip(() => {
  quiet();
  enter(name);
  cutTo(name);
  change();
});
const ease = (seconds, fn, how = smooth) => film.during(seconds, (k) => fn(how(k)));

/** A longer horizon. From Ida’s bench to the timber at Nora’s table. */
async function plans(dial) {
  state.act = "plans";
  Object.assign(go, { tone: 1.52, az: NOTCH, el: 0.11, reach: 57, strong: 1, mist: 0.42, wide: 0.99994, air: 0.7, exposure: 0.91, lamp: 0, given: 1 });
  spread.all();
  valley.now = 9999;
  valley.parts.cables.visible = false;
  starlings.userData.uniforms.rise.value = 0;
  enter(undefined, OVER_ALL);
  hill.group.visible = meadow.visible = false;
  cutTo("rising");
  film.reading = false;
  Object.assign(score.nature, { sea: 0.38, birds: 0.35, fall: 0.17 });
  sound.mood("warm", { loud: 0.42, open: 1300, seconds: 1.6 });
  void fly("above", 8.18);
  await dial.fade(0, 1.38);
  dial.remove();
  await teller.tell("plans", { rest: 0.96 });
}

async function idea() {
  await place("table", () => {
    Object.assign(score.nature, { birds: 0.38, fall: 0.4 });
    sound.mood("lift", { loud: 0.45, open: 800, seconds: 1 });
  });
  state.act = "work";
  const beam = read("beam", [["Steg", "footbridge"]]);
  await beam.until(0, 0.66);
  void ease(1.6, table.raise);
  void film.during(6, (k) => (table.ring.come.value = k));
  for (const [i, note] of [50, 57, 62, 66].entries()) sound.note("organ", note, { loud: 0.09, late: 0.3 + i * 0.5, long: 4 - i * 0.5, wet: 0.9 });
  await beam.done;
  table.come();
  const work = read("work", [["Wie viel Platz", "How much room"]], 0.67);
  await work.until(0);
  table.agree();
  await work.done;

  // Return to the very photograph and drawing used in films 6 and 16.
  // Show the physical gap once more, with no review or version metadata.
  const s = film.survey = { memory: true, reference: 1, first: 0, proposal: 0,
    photo: 0, match: 0, draw: 0, look: 0, accept: 0, space: 0 };
  const page = print(film, "footbridge", f => compare(f, s, words.language === "de"));
  await page.fade(1, 0.82);
  film.reading = true;
  const level = read("photo", [["Spur", "mark"], ["Mira", "Mira"], ["Platz", "room"]], 1.56);
  await level.until(0, 0.51);
  void ease(0.9, k => { s.match = k; });
  await level.until(1, 0.45);
  sound.note("paper", 57, { loud: 0.35 });
  await ease(0.58, k => { s.proposal = k; });
  await ease(1.38, k => { s.draw = k; });
  await level.until(2, 0.59);
  await ease(0.62, k => { s.space = k; });
  await level.done;
  return page;
}

/** Nothing for a moment. Then the sun comes over the mountains, and for the first time all voices of the series sound at once. */
async function sunbreak(page) {
  teller.ready("bridge", "nobody");
  sound.hush(0.25);
  Object.assign(score.nature, { sea: 0.1, birds: 0, gulls: 0, fall: 0 });
  await dip(() => {
    quiet();
    Object.assign(go, { tone: 1.6, az: NOTCH, el: 0.128, reach: 70, strong: 1.4, mist: 0.42, wide: 0.99984, air: 0.5, exposure: 1 });
    light.parts.value.set(1, 1, 0, 1);
    enter();
    cutTo("toSun");
  }, 0.6);
  state.act = "still";
  film.reading = false;
  await page.fade(0, 1.16);
  page.remove();
  await film.wait(1.5);
  state.act = "sunbreak";
  const long = score.together();
  void film.during(9, (k) => {
    if (here) return;
    go.el = mix(0.128, 0.2, smooth(k * 1.6));
    go.tone = mix(1.6, 2.4, smooth(k * 1.4));
    go.exposure = 1 + 0.06 * Math.sin(smooth(k * 1.3) * Math.PI);
    go.gold = mix(1, 1.35, smooth(k * 2));
    light.parts.value.z = smooth(k * 2.6);
  });
  void film.during(isCalm ? 0.1 : 6, (k) => (starlings.userData.uniforms.rise.value = k));
  void film.wait(1.2).then(() => {
    Object.assign(score.nature, { birds: 1, sea: 0.5 });
    hill.child.pose("lift", 1);
    hill.amara.pose("sing", 1);
    hill.jonas.lookAt(hill.ida);
    hill.ida.lookAt(hill.jonas);
  });
  void fly("whole", 7, smooth);
  // Keep the last sunlit frame over the bridge for one breath, starting
  // on the fifth note. Read the canvas in the very same paint as WebGL.
  // A silent fast-forward can skip that paint and continue normally.
  let sunlight;
  function catchLight() {
    const source = $("valley");
    sunlight = document.createElement("canvas");
    sunlight.setAttribute("aria-hidden", "true");
    sunlight.className = "together-print";
    sunlight.width = source.width;
    sunlight.height = source.height;
    sunlight.getContext("2d").drawImage(source, 0, 0);
    document.body.append(sunlight);
  }
  await film.during(4.4, (k) => { if (k === 1) film.layers.add(catchLight); });
  film.layers.delete(catchLight);
  go.bridge = go.shown = 1;
  go.exposure = 1;
  go.gold = 1.2;
  enter("bridge");
  cutTo("bridge");
  // Everybody else may come over it as well, but these two were first.
  for (const one of bridge.persons) one.group.visible = false;
  if (sunlight) void film.during(1.05, (k) => {
    sunlight.style.opacity = 1 - smooth(k);
  }).then(() => sunlight.remove());
  state.act = "bridge";
  await film.wait(long - 4.4 - 1.6);
}
/** There it stands. The lights on it were people. */
async function crossing() {
  teller.ready("tray", "hour", "take", "returning");
  sound.mood("home", { loud: 0.4, open: 1100, seconds: 2 });
  score.nature.fall = 0.7;
  void sound.cue("crossing", { level: 0.6, pan: -0.1 });
  const line = say("bridge", 0.9);
  await line.at("stands");
  state.beat = "stands";
  await film.wait(1.6);
  const { walkers } = bridge;
  const who = walkers.filter(({ way }) => way < 0).reduce((best, one) => (Math.abs(one.t - 0.56) < Math.abs(best.t - 0.56) ? one : best));
  bridge.aim(who.t - (who.speed * 4) / LONG);
  void fly("bridge.nearer", 4.2);
  label(over(valley, (v) => { const at = deck(who.t, who.side); return v.set(at.x, at.y + 1.9, at.z); }), of("people"), { up: 24 });
  state.beat = "people";
  // By day one sees who carries them.
  void ease(3.4, (k) => (go.shown = 1 - k));
  await line.over;
  await film.wait(0.9);
  go.given = 0;
}
/** Two had planned it. The others came because they wanted to. */
async function nobody() {
  await dip(() => {
    quiet();
    state.act = "nobody";
    enter("bridge");
    cutTo("bridge.close");
    for (const one of [bridge.nora, bridge.mira]) one.group.visible = true;
    bridge.arrive();
  }, 0.3);
  score.phrase(4, 0.85);
  const two = [bridge.nora, bridge.mira].map((one, i) => label(over(valley, (v) => one.head(v)), of(["nora", "mira"][i]), { up: film.isTall ? 26 : 40, className: "small" }));
  const line = say("nobody", 1.2);
  await line.at("others");
  quiet(...two);
  void fly("bridge.row", 3.2);
  await line.at("brought");
  void sound.cue("hammer", { level: 0.43, pan: 0.23 });
  state.beat = "brought";
  for (const i of bridge.others.keys()) {
    // The rope, loaf, plank and singer are visible as the camera passes.
    // Four simultaneous labels used to pile up at the edge of a phone.
    sound.note(["wood", "pluck", "wood", "voice"][i], [62, 66, 69, 74][i], { loud: 0.22, wet: 0.7, long: 0.8 });
    await film.wait(0.45);
  }
  await line.over;
}
/** Nora does not need the lantern any more. She looks over the valley, and then at you. */
async function take(landscape) {
  const { nora, lamp } = hill;
  quiet();
  Object.assign(go, { az: NOTCH, el: 0.2, reach: 40, tone: 2.6, exposure: 1.02, mist: 0.7, gold: 1.2, people: 0.2, wide: 0.99984, air: 0.5, given: 1 });
  enter();
  cutTo("nora");
  Object.assign(day.focus, { x: n0.x, y: n0.y, z: n0.z - 1, wide: 9 });
  drift = [-0.32, -0.04, 0.35];
  state.act = "take";
  film.reading = false;
  await landscape.fade(0, 1.4);
  landscape.remove();
  // Down on the wall beside her
  const beside = new THREE.Vector3(n0.x - (film.isTall ? 0.34 : 0.46), n0.y + 0.02, n0.z - 0.02);
  nora.over("reach", 1, { seconds: 0.6 });
  nora.reachFor(beside);
  nora.lookAt(beside);
  await film.wait(0.8);
  nora.lit = 0;
  nora.lantern.visible = false;
  lamp.position.copy(beside);
  lamp.visible = true;
  score.lantern();
  await film.wait(0.25);
  nora.reachFor(null);
  nora.over(null);
  nora.lookAt(new THREE.Vector3(-40, 60, 0));
  const line = say("take", 1.8);
  await line.at("you");
  nora.lookAt({ head: (v) => v.copy(camera.position) });
  state.beat = "seen";
  const from = [...view];
  const mine = flying;
  const head = nora.head(new THREE.Vector3());
  void film.during(isCalm ? 0.01 : 4, (k) => mine === flying && [...from.slice(0, 3), mix(from[3], head.x + 0.16, 0.7), head.y - 0.14, mix(from[5], head.z - 0.05, 0.7), from[6] * 0.78].forEach((n, i) => (view[i] = mix(from[i], n, smooth(k)))));
  await line.over;
}
/** Pull back around the seat and tilt into the notch between the peaks.
 * The close shot focuses two metres away, the last one seven hundred.
 * Interpolating their aim points directly would whip the camera through
 * most of the turn in the first few frames. Interpolate angles instead. */
function leaveWall() {
  const frame = ++flying;
  const [x, y, z, tx, ty, tz, fov] = view;
  const sway = drifted / 11;
  const cx = tx + drift[0] * sway * 0.3;
  const eye = [x + drift[0] * sway, y + drift[1] * sway, z + drift[2] * sway];
  const distance = Math.hypot(eye[0] - cx, eye[2] - tz);
  const from = Math.atan2(eye[0] - cx, eye[2] - tz);
  const tilt = Math.atan2(ty - eye[1], distance);
  drift = [0, 0, 0];
  shot = "last";
  return film.during(5.2, (k) => {
    if (frame !== flying) return;
    const [a, b, c, u, v, w, lens] = lastShot();
    const t = smooth(k);
    const angle = mix(from, Math.atan2(a - cx, c - tz), t);
    const r = distance * (Math.hypot(a - cx, c - tz) / distance) ** t;
    const dx = cx + Math.sin(angle) * r;
    const dy = mix(eye[1], b, t) + 0.45 * Math.sin(t * Math.PI);
    const dz = tz + Math.cos(angle) * r;
    const horizon = Math.hypot(u - a, w - c);
    const open = smooth((k - 0.14) / 0.86);
    const bearing = mix(-angle, Math.atan2(u - a, c - w), open);
    const up = mix(tilt, Math.atan2(v - b, horizon), open);
    const focus = distance * (horizon / distance) ** open;
    view[0] = dx;
    view[1] = dy;
    view[2] = dz;
    view[3] = dx + Math.sin(bearing) * focus;
    view[4] = dy + Math.tan(up) * focus;
    view[5] = dz - Math.cos(bearing) * focus;
    view[6] = mix(fov, lens, t);
  });
}
/** Back to the wall. The sun stands where the star stands in all the other films. */
async function end() {
  state.act = "over";
  Object.assign(go, { people: 0.42 });
  const { el, tone, exposure } = go;
  const turn = (k) => Object.assign(go, { az: NOTCH, el: mix(el, 0.215, k), tone: mix(tone, 2.7, k), mist: mix(0.7, 0.4, k), exposure: mix(exposure, 0.95, k) });
  for (const one of [hill.nora, hill.child]) one.over(null);
  hill.nora.lookAt(null);
  if (isCalm) await dip(() => (turn(1), cutTo("last")), 0.7);
  else {
    void ease(3.2, turn);
    await leaveWall();
  }
  setFocus(ON_HILL);
  sound.theme("glass", { beat: 0.62, loud: 0.16, answer: false, up: 12 });
  document.body.classList.add("day");
  state.isOver = true;
  await words.end({ from: () => ({ ...sunAt(), size: 60 }) });
}
async function story() {
  const dial = await measure();
  await plans(dial);
  await sunbreak(await idea());
  await crossing();
  await nobody();
  quiet();
  const landscape = await route.across();
  await take(landscape);
  await route.back();
  await end();
}

again();
await warm.finish();
cutTo("evening");
enter();
resize({ W: innerWidth, H: innerHeight, ratio: Math.min(devicePixelRatio || 1, 1.5) });
step(0, 0);
fewer = clamp(Math.sqrt(0.024 / (await secondsFor(() => draw(0), valley.renderer.getContext()))), 0.5, 1);
await goOut();
globalThis.film = film;
globalThis.stage = { draw, state, valley, go, day, places, hill, view, words, missing, light, setFocus, cutTo, enter, shotOf, sunAt, score, sound, get here() { return here; } };
film.start();
void film.wait(0.6).then(() => document.body.classList.remove("lit"));
void story();
