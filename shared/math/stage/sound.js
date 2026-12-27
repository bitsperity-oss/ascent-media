// Short, unpitched contact sounds. Construct the audio graph only on a deliberate gesture.
import { random } from "../core/numbers.js";
export function contacts() {
  let audio, noise, enabled = true;
  function enable() {
    if (!enabled || !globalThis.AudioContext) return;
    try {
      if (!audio) {
        audio = new AudioContext();
        noise = audio.createBuffer(1, Math.ceil(0.16 * audio.sampleRate), audio.sampleRate);
        const rng = random(3571);
        const channel = noise.getChannelData(0);
        for (let i = 0; i < channel.length; i++) channel[i] = rng() * 2 - 1;
      }
      if (audio.state === "suspended") audio.resume().catch(() => {});
    } catch { enabled = false; }
  }
  return {
    get enabled() { return enabled; },
    toggle() {
      enabled = !enabled;
      if (enabled) enable();
      else audio?.suspend().catch(() => {});
    },
    enable,
    tap(weight = 1, delay = 0) {
      if (!enabled || !audio || !noise) return;
      const t = audio.currentTime + delay;
      const source = audio.createBufferSource(), gain = audio.createGain(), tone = audio.createBiquadFilter();
      source.buffer = noise;
      tone.type = "bandpass";
      tone.frequency.value = 1400 / weight;
      tone.Q.value = 2.8;
      gain.gain.setValueAtTime(0.34, t);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.13);
      source.connect(tone).connect(gain).connect(audio.destination);
      source.start(t);
    },
  };
}
