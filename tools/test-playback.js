// Host policy and gesture order are not reliable switches in desktop browser
// emulation. Exercise them here. test-series.js uses real clocks and tracks.
import assert from "node:assert/strict";
import test from "node:test";
import { needsMediaPlayer, playback, soundControl } from "../shared/together/playback.js";

function scene({ media = false, accept = "touchend", early = false } = {}) {
  const page = new EventTarget();
  globalThis.addEventListener = page.addEventListener.bind(page);
  globalThis.document = Object.assign(new EventTarget(), { hidden: false });
  let gesture;
  const speaker = {
    dataset: {},
    setAttribute(key, value) { this[key] = value; },
  };
  const path = new Set();
  const mix = {
    connect(node) { path.add(node); assert.equal(path.size, 1, "two audible paths"); return node; },
    disconnect(node) { assert(path.delete(node)); },
  };
  const track = { stop() { this.stopped = true; } };
  const stream = { stream: { getTracks: () => [track] } };
  const context = Object.assign(new EventTarget(), {
    state: "suspended",
    destination: {},
    createMediaStreamDestination: () => stream,
    set(state) {
      this.state = state;
      this.dispatchEvent(new Event("statechange"));
    },
    async suspend() { this.set("suspended"); },
    resume() {
      if (accept && gesture !== accept) return new Promise(() => {});
      this.set("running");
      return Promise.resolve();
    },
  });
  let player;
  globalThis.Audio = class extends EventTarget {
    constructor() { super(); player = this; }
    paused = true;
    readyState = 0;
    async play() {
      if (this.fail) throw new DOMException("Unsupported", "NotSupportedError");
      if (accept && gesture !== accept) throw new DOMException("Tap required", "NotAllowedError");
      this.paused = false;
      if (this.stalled) {
        this.readyState = 1;
        this.dispatchEvent(new Event("waiting"));
        return new Promise(() => {});
      }
      this.readyState = 3;
      this.dispatchEvent(new Event("playing"));
    }
    pause() {
      this.paused = true;
      this.dispatchEvent(new Event("pause"));
    }
  };
  const sound = { muted: false, toggle() { this.muted = !this.muted; }, playback: playback(context, mix, media) };
  const fire = (type, button = false) => {
    gesture = type;
    const event = new Event(type);
    event.composedPath = () => button ? [{}, speaker, page] : [page];
    page.dispatchEvent(event);
    if (button && type === "click") speaker.onclick();
    gesture = undefined;
  };
  sound.playback.wake();
  if (early) fire("touchend");
  const draw = soundControl(speaker, sound, () => ({ soundOn: "On", soundOff: "Off", tap: "Tap" }));
  draw();
  const tap = () => ["pointerdown", "pointerup", "touchend", "click"].forEach(type => fire(type, true));
  return { context, sound, player, path, track, stream, speaker, fire, tap };
}

test("use a playback session where possible and a media element inside a restricted frame", () => {
  const session = { type: "auto" };
  Object.defineProperty(navigator, "audioSession", { configurable: true, value: session });
  assert.equal(needsMediaPlayer(), false);
  assert.equal(session.type, "playback");
  session.type = "play-and-record";
  assert.equal(needsMediaPlayer(), false);
  assert.equal(session.type, "play-and-record");
  Object.defineProperty(session, "type", { get: () => "auto", set() {} });
  assert.equal(needsMediaPlayer(), true);
  delete navigator.audioSession;
  globalThis.CSS = { supports: () => true };
  assert.equal(needsMediaPlayer(), true);
  globalThis.CSS = { supports: () => false };
  assert.equal(needsMediaPlayer(), false);
});

test("a tap while the opening scene loads counts before the controls arrive", () => {
  const { speaker, context } = scene({ early: true });
  assert.equal(context.state, "running");
  assert.equal(speaker.dataset.tap, undefined);
});

for (const accept of ["pointerup", "touchend", "click"]) {
  test("one speaker tap unlocks on " + accept + " without also muting", () => {
    const { context, sound, tap, speaker } = scene({ accept });
    assert.equal(speaker["aria-pressed"], "false");
    assert.equal(speaker.dataset.tap, "Tap");
    tap();
    assert.equal(context.state, "running");
    assert(!sound.muted);
    assert.equal(speaker.dataset.tap, undefined);
    assert.equal(speaker["aria-pressed"], "true");
    tap();
    assert(sound.muted);
    tap();
    assert(!sound.muted);
  });
}

test("touch followed by click without any pointer event is still a single activation", () => {
  const { sound, fire, speaker } = scene({ media: true });
  fire("touchend", true);
  fire("click", true);
  assert(!sound.muted);
  assert.equal(speaker["aria-pressed"], "true");
});

test("a denied play keeps the prompt even when the audio clock runs", async () => {
  const { context, speaker, tap, player } = scene({ media: true, accept: "keydown" });
  context.set("running");
  tap();
  await Promise.resolve();
  assert(player.paused);
  assert.equal(speaker.dataset.tap, "Tap");
  assert.equal(speaker["aria-pressed"], "false");
});

test("an interrupted player can be unlocked again, even without a pointer event", async () => {
  const { speaker, sound, context, player, fire } = scene({ media: true, accept: "click" });
  fire("touchend");
  await Promise.resolve();
  assert.equal(speaker.dataset.tap, "Tap");
  fire("click", true);
  assert.equal(speaker.dataset.tap, undefined);
  context.set("interrupted");
  assert.equal(speaker.dataset.tap, "Tap");
  fire("click");
  assert(!sound.muted && !sound.playback.waiting);
  player.pause();
  assert.equal(speaker["aria-label"], "On");
  fire("click", true);
  assert(!player.paused);
  assert.equal(speaker["aria-label"], "Off");
});

test("pause, reading and backgrounding cannot leak film sound or undo mute", () => {
  const { sound, context, player, fire, tap, speaker } = scene({ media: true, accept: null });
  const visibility = hidden => {
    document.hidden = hidden;
    document.dispatchEvent(new Event("visibilitychange"));
  };
  assert(!player.paused);
  sound.playback.hold(true);
  visibility(true);
  fire("pageshow");
  visibility(false);
  fire("touchend");
  assert.equal(speaker.dataset.tap, undefined);
  assert(player.paused && context.state === "suspended");
  sound.playback.hold(false);
  assert(!player.paused && context.state === "running");
  tap();
  visibility(true);
  assert(player.paused);
  visibility(false);
  assert(sound.muted && !player.paused);
  assert.equal(speaker["aria-pressed"], "false");
});

test("a failed media output releases its track and routes the mix directly exactly once", async () => {
  const { context, player, track, stream, path, fire, speaker } = scene({ media: true });
  assert(path.has(stream));
  player.fail = true;
  fire("touchend");
  await Promise.resolve();
  assert(track.stopped);
  assert.deepEqual([...path], [context.destination]);
  assert.equal(speaker.dataset.tap, undefined);
});

test("shader compilation can delay the playing event until after audio data arrives", t => {
  t.mock.timers.enable({ apis: ["setTimeout"] });
  const { player, path, fire, track, stream } = scene({ media: true });
  player.stalled = true;
  fire("touchend");
  player.readyState = 4;
  t.mock.timers.tick(1500);
  player.dispatchEvent(new Event("playing"));
  assert(!track.stopped);
  assert.deepEqual([...path], [stream]);
});

test("a live stream can wait forever with paused=false while the film clock advances", t => {
  t.mock.timers.enable({ apis: ["setTimeout"] });
  const { player, speaker, context, path, fire, track } = scene({ media: true });
  player.stalled = true;
  fire("touchend");
  assert.equal(context.state, "running");
  assert(!player.paused && player.readyState === 1);
  t.mock.timers.tick(1500);
  assert(track.stopped);
  assert(player.paused);
  assert.deepEqual([...path], [context.destination]);
  assert.equal(speaker.dataset.tap, undefined);
});
