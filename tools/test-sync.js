// An animation frame does not guarantee that the speakers played a
// frame's worth of audio. Reproduce the slowdown measured during "pairs"
// and cover replay, pause, hidden previews and gesture-blocked autoplay.
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { resumeAt } from "./resume.js";
import { direction, stagePortrait } from "./portrait.js";

Object.assign(globalThis, {
  innerWidth: 1280, innerHeight: 720, devicePixelRatio: 1.5,
  matchMedia: () => ({ matches: false }), location: { hash: "" },
  document: { hidden: false, addEventListener() {} }, addEventListener() {},
  requestAnimationFrame: f => { next = f; },
});
let next;
const { createFilm } = await import("../shared/together/film.js");
const lines = JSON.parse(await readFile("src/trade/voice.json", "utf8"));

async function playback(sampleRate) {
  const film = createFilm({});
  const audio = { currentTime: 9, sampleRate, state: "running" };
  film.followAudio(audio);
  let frame = 0;
  const advance = (ms, played) => {
    frame += ms;
    audio.currentTime += played;
    next(frame);
  };
  await film.start();
  advance(0, 0);
  return { film, audio, advance };
}

for (const rate of [44100, 48000, 96000]) {
  test("complete speech with a slow output clock at " + rate + " Hz", async () => {
    const { film, advance } = await playback(rate);
    let nextWord = false;
    const duration = lines.en.pairs + .92 + .60;
    const complete = film.wait(duration).then(() => { nextWord = true; });
    // The display has reached the next line, but the voice is still
    // playing. Use the actual take length, including a re-recorded line.
    const slow = Math.ceil(duration / .06);
    const before = Math.ceil(duration / .04) - 1;
    assert(slow * .04 < lines.en.pairs);
    for (let i = 0; i < slow; i++) advance(60, .04);
    await Promise.resolve();
    assert(Math.abs(film.time - slow * .04) < 1 / rate);
    assert(!nextWord);
    for (let i = slow; i < before; i++) advance(25, .04);
    await Promise.resolve();
    assert(!nextWord);
    advance(25, .04);
    advance(25, .04);
    await complete;
    assert(nextWord);
    assert(Math.abs(film.time - (before + 2) * .04) < 1 / rate);
  });
}

test("wall clock before a gesture and rebase at pause and visibility changes", async () => {
  const { film, audio, advance } = await playback(48000);
  audio.state = "suspended";
  advance(250, 0);
  assert(Math.abs(film.time - .25) < 1e-8);
  audio.state = "running";
  advance(20, .02);
  advance(100, 0);
  assert(Math.abs(film.time - .27) < 1e-8);
  for (const [object, key] of [[film, "paused"], [document, "hidden"]]) {
    const at = film.time;
    object[key] = true;
    advance(15000, 15);
    object[key] = false;
    advance(20, .02);
    assert.equal(film.time, at);
    advance(40, .04);
    assert(Math.abs(film.time - at - .04) < 1e-8);
  }
  film.paused = true;
  const at = film.time;
  await film.run(.5, .125);
  assert(Math.abs(film.time - at - .5) < 1e-8);
});

test("the held camera only moves on a manual step", async () => {
  const { film, advance } = await playback(48000);
  advance(40, .04);
  const at = film.time;
  for (let i = 0; i < 80; i++) advance(0, .05);
  assert.equal(film.time, at);
  await film.run(.5, .125);
  for (let i = 0; i < 20; i++) advance(0, .01);
  assert(Math.abs(film.time - at - .5) < 1e-8);
  advance(40, .04);
  assert(Math.abs(film.time - at - .54) < 1e-8);
});

test("frame-stepped editions keep exactly their old 25 fps timebase", async () => {
  const { film, advance } = await playback(48000);
  let expected = 0;
  for (let i = 0; i < 15000; i++) {
    advance(40, 1920 / 48000);
    expected += .04;
    assert.equal(film.time, expected);
  }
});

async function upright(t, name, cues, language = "de") {
  const shot = await playback(48000);
  globalThis.film = shot.film;
  t.after(() => {
    delete globalThis.film;
    delete globalThis.portraitNotes;
  });
  const lines = Object.entries(cues).map(([key, n]) => Object.freeze({ key, begin: n / 25 }));
  stagePortrait({ fps: 25, plan: direction(name, language), lines: Object.freeze(lines) });
  return { ...shot, tick: () => shot.advance(40, 1920 / 48000) };
}

test("the last message in the English valley lands on its wooden note", async t => {
  assert.equal(direction("switch", "de"), undefined);
  const { film, tick } = await upright(t, "switch", { question: 644 }, "en");
  globalThis.stage = { state: { act: "outage" } };
  t.after(() => { delete globalThis.stage; });
  for (let i = 0; i < 519; i++) tick();
  let arrived = false;
  const last = film.wait(4.2).then(() => { arrived = true; });
  for (let i = 0; i < 124; i++) tick();
  await Promise.resolve();
  assert.equal(arrived, false);
  tick();
  await last;
  assert.equal(Math.round(film.time * 25), 644);
  assert.deepEqual(globalThis.portraitNotes, [{ shot: "messages", start: 519, end: 644, correction: 20 }]);
  assert.throws(() => film.wait(4.2), /Rehearse/);
});

// These are the cue frames heard in the two prints. In German the hold
// already fits. English needs four more frames once the grains have settled.
for (const [language, wish, pick, stepTwo, correction] of [
  ["de", 658, 1162, 1217, 0],
  ["en", 694, 1222, 1281, 4],
]) {
  test("vertical grains settle on cue with the original " + language + " track", async t => {
    const { film, tick } = await upright(t, "number", { wish, stepTwo }, language);
    film.card = { isFalling: true, time: 0 };
    for (let i = 1; i <= pick; i++) {
      const before = film.card.time;
      tick();
      const extra = (film.card.time - before) * 25;
      assert(extra >= 0 && extra <= .06);
      if (i <= wish - 102 || i > wish - 2) assert.equal(extra, 0);
      assert.equal(Math.round(film.time * 25), i);
    }
    assert.equal(Math.round(film.card.time * 25), 4);
    film.act = "pick";
    let seen = false;
    const still = film.wait(2.2).then(() => { seen = true; });
    for (let i = pick; i < stepTwo - 1; i++) tick();
    await Promise.resolve();
    assert.equal(seen, false);
    tick();
    await still;
    assert.equal(Math.round(film.time * 25), stepTwo);
    assert.deepEqual(globalThis.portraitNotes, [
      { shot: "fall", start: wish - 102, end: wish - 2, correction: -4 },
      { shot: "pick", start: pick, end: stepTwo, correction },
    ]);
  });
}

test("only the German island hold changes, before the next spoken line", async t => {
  assert.equal(direction("seabed", "en"), undefined);
  const { film, tick } = await upright(t, "seabed", { stepThree: 1121 });
  film.state = { act: "books" };
  const ordinary = film.wait(2.4);
  for (let i = 0; i < 1045; i++) tick();
  await ordinary;
  assert.equal(globalThis.portraitNotes.length, 0);
  film.state.act = "news";
  const still = film.wait(2.4);
  for (let i = 0; i < 58; i++) tick();
  await still;
  assert.equal(Math.round(film.time * 25), 1103);
  assert.equal(globalThis.portraitNotes[0].correction, -2);
  assert.throws(() => film.wait(2.4), /Rehearse/);
});

test("the longer English inscription starts one frame earlier and leaves the wave intact", async t => {
  assert.equal(direction("sand", "de"), undefined);
  const { film, tick } = await upright(t, "sand", { photos: 67 }, "en");
  film.act = { name: "open" };
  for (let i = 0; i < 67; i++) tick();
  const write = film.wait(2);
  for (let i = 0; i < 49; i++) tick();
  await write;
  assert.equal(Math.round(film.time * 25), 116);
  assert.throws(() => film.wait(2), /Rehearse/);
  film.act.name = "tide";
  const water = film.wait(.9);
  for (let i = 0; i < 23; i++) tick();
  await water;
  assert.equal(Math.round(film.time * 25), 139);
  assert.deepEqual(globalThis.portraitNotes, [{ shot: "writing", start: 67, end: 116, correction: -1 }]);
});

for (const [language, ask] of [["de", 2186], ["en", 2310]]) {
  test("the tall page settles into focus on the first syllable in " + language, async t => {
    const { film, tick } = await upright(t, "dont-read", { ask }, language);
    film.state = { act: "page", isTurned: false };
    const page = film.during(.9, () => {});
    for (let i = 0; i < ask - 20; i++) tick();
    await page;
    assert.deepEqual(globalThis.portraitNotes, []);
    film.state.isTurned = true;
    const ease = [];
    const settle = film.during(.9, k => ease.push(k));
    for (let i = 0; i < 20; i++) tick();
    await settle;
    assert.equal(Math.round(film.time * 25), ask);
    assert.equal(ease.length, 20);
    assert.equal(ease.at(-1), 1);
    assert(ease.every((n, i) => i === 0 || n > ease[i - 1]));
    assert.deepEqual(globalThis.portraitNotes, [{ shot: "page", start: ask - 20, end: ask, correction: -3 }]);
    assert.throws(() => film.during(.9, () => {}), /Rehearse/);
  });
}

test("a resumed print keeps each signature, serial number and payment path in a single take", () => {
  const cues = (keys) => keys.split(" ").map((key, index) => ({ key, begin: 10 * (index + 1) }));
  for (const [name, keys] of [["hers", "idea take"], ["gravity", "river build"]]) {
    const lines = cues(keys);
    assert.equal(resumeAt(name, 100, 25, lines), 75);
    assert.equal(resumeAt(name, 400, 25, lines), 250);
    assert.equal(resumeAt(name, 524, 25, lines), 250);
    assert.equal(resumeAt(name, 525, 25, lines), 500);
    assert.equal(resumeAt(name, 400, 25), 0);
  }
  // Ida's four unspent notes are still legible after the desk scene.
  const wallet = cues("idea honest little take");
  assert.equal(resumeAt("hers", 820, 25, wallet), 250);
  assert.equal(resumeAt("hers", 1024, 25, wallet), 250);
  assert.equal(resumeAt("hers", 1025, 25, wallet), 1000);
  const numbers = cues("stepOne stepTwo stepThree next");
  assert.equal(resumeAt("number", 574, 25, numbers), 250);
  assert.equal(resumeAt("number", 575, 25, numbers), 550);
  assert.equal(resumeAt("number", 1000, 25, numbers), 725);
  assert.equal(resumeAt("say", 4000, 25), 0);
  assert.equal(resumeAt("moonstone", 4000, 25, cues("ask take")), 0);
  assert.equal(resumeAt("flash", 3907, 25, cues("network problem quick")), 0);
  assert.equal(resumeAt("hold", 24, 25), 0);
  assert.equal(resumeAt("hold", 4000, 25), 3975);
  assert.throws(() => resumeAt("hers", 800, 25, []), /Missing cue/);
});
