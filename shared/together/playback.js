// Web Audio can use the ringer path on iPhone. Ask for the same kind
// of session as a movie. A sandboxed work can get "auto" back even when
// the setter succeeds. No microphone or change to the sandbox is needed.
export function needsMediaPlayer() {
  try {
    const session = navigator.audioSession;
    if (session) {
      if (session.type !== "auto") return false;
      session.type = "playback";
      return session.type !== "playback";
    }
  } catch {
    return true; // The embedding page owns the session.
  }
  // Mobile WebKit can also omit the API altogether on a local HTTP page.
  return CSS.supports("-webkit-touch-callout", "none");
}

// Keep one soundtrack, one clock and one audible output. Where the work
// cannot select playback itself, send the finished stereo mix to an audio
// element. This stream is made locally, entirely from the film's own audio.
export function playback(context, mix, usePlayer) {
  let player, stream, held = false;
  let label = () => {}, watchdog;
  const resting = () => held || document.hidden;
  // Read the live state. Loading a scene can hold up the "playing" event
  // even when the element already has audio samples.
  const buffering = () => player && !player.paused && player.readyState < 2;
  const stalled = () => !resting() && context.state === "running" && buffering();

  // A local stream has no network to wait for. WebKit can leave it on
  // HAVE_METADATA with play() pending and both clocks advancing. Allow a
  // short start-up, then route the same mix directly before the first line.
  function changed() {
    if (!stalled()) {
      clearTimeout(watchdog);
      watchdog = undefined;
    } else {
      watchdog ??= setTimeout(() => {
        watchdog = undefined;
        if (stalled()) direct();
      }, 1000);
    }
    label();
  }
  function direct() {
    if (player) {
      player.pause();
      if (player.srcObject) player.srcObject = null;
      player = undefined;
    }
    if (stream) {
      mix.disconnect(stream);
      for (const track of stream.stream.getTracks()) track.stop();
      stream = undefined;
    }
    mix.connect(context.destination);
    changed();
  }
  if (usePlayer && context.createMediaStreamDestination) {
    try {
      player = new Audio();
      stream = mix.connect(context.createMediaStreamDestination());
      player.srcObject = stream.stream;
      for (const event of ["playing", "pause", "waiting"]) player.addEventListener(event, changed);
      player.addEventListener("error", () => { if (player) direct(); });
    } catch { direct(); }
  } else direct();

  function wake(force = false) {
    if (resting() || context.state === "closed") return;
    // Do both in the gesture itself. resume() may wait indefinitely for
    // consent, so never put play() or a later retry behind that promise.
    if (force || context.state !== "running") void context.resume().catch(() => changed());
    if (player?.paused) {
      void player.play().catch(error => {
        if (!player || resting()) return;
        if (error.name === "NotAllowedError" || error.name === "AbortError") changed();
        else direct();
      });
      changed();
    }
  }
  function sync() {
    if (resting()) {
      player?.pause();
      if (context.state !== "closed") void context.suspend().catch(() => changed());
    } else wake(true); // A rapid return may race a still-pending suspend().
    changed();
  }
  // Some films prepare a 3D scene before creating the controls. A tap
  // on the opening star already belongs to this window.
  let onGesture = () => wake();
  for (const kind of ["pointerdown", "pointerup", "touchend", "keydown", "click"]) {
    addEventListener(kind, event => onGesture(event), { capture: true, passive: true });
  }
  context.addEventListener("statechange", () => changed());
  document.addEventListener("visibilitychange", sync);
  addEventListener("pageshow", () => wake());
  return {
    wake,
    hold(value) { held = value; sync(); },
    get waiting() { return !resting() && (context.state !== "running" || player?.paused || Boolean(buffering())); },
    bindControl(redraw, gesture) { label = redraw; onGesture = gesture; },
  };
}

// A single tap delivers multiple events. Remember what the button meant
// at the start of the tap even if the context wakes before its click.
export function soundControl(button, sound, text) {
  const waiting = () => !sound.muted && sound.playback.waiting;
  const label = () => {
    const on = !sound.muted && !waiting();
    button.setAttribute("aria-label", on ? text().soundOff : text().soundOn);
    button.setAttribute("aria-pressed", String(on));
    if (waiting()) button.dataset.tap = text().tap;
    else delete button.dataset.tap;
  };
  let enabling = false;
  function gesture(event) {
    const speaker = event.composedPath().includes(button);
    if (event.type === "pointerdown" || event.type === "keydown") enabling = false;
    if (event.type === "click" && speaker) return;
    if (!waiting()) return;
    if (speaker) enabling = true;
    sound.playback.wake();
  }
  button.onclick = () => {
    if (!enabling && !waiting()) sound.toggle();
    enabling = false;
    if (!sound.muted) sound.playback.wake();
    label();
  };
  sound.playback.bindControl(label, gesture);
  return label;
}
