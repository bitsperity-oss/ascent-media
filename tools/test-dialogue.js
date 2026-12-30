// An author can run this on a clean build without a browser or local recordings.
// The real film, audio levels and exact cut points are checked separately.
import assert from "node:assert/strict";
import { readFile, readdir } from "node:fs/promises";
import test from "node:test";
import { scriptAt } from "./film-script.js";
import { printCaptions } from "./captions.js";
import { fieldnotes } from "../shared/together/fieldnotes.js";
import { direction } from "./series/direction.js";
import { scenes } from "./series/scenes.js";

const json = async file => JSON.parse(await readFile(file, "utf8"));
const names = Object.keys(fieldnotes);
assert.equal(names.length, 19);
assert.deepEqual(names.slice(13), ["hers", "wave", "pencil", "gravity", "dont-read", "morning"]);
assert.deepEqual(Object.keys(scenes), names);
assert.deepEqual(Object.keys(direction), names);

for (const name of names) {
  test(name + " · both sets of speech, word marks and printed captions", async () => {
    const source = "src/" + name + "/";
    const box = "works/" + name + "/";
    const spoken = await json(source + "spoken.json");
    const lengths = await json(source + "voice.json");
    const marks = await json(source + "timing.json");
    const keys = Object.keys(spoken.de);
    const { messages, order } = await scriptAt(source);
    assert.deepEqual(keys, order, "Record the current cut");
    assert.deepEqual(Object.keys(spoken.en), keys);
    const markers = scenes[name].moments.map(([k]) => k);
    assert(markers.length >= 3, name + " · give the reader at least three entry points");
    assert.deepEqual(markers, keys.filter(key => markers.includes(key)), "Missing, duplicate or out-of-order book marker");
    let previous = -1;
    for (const [k, , links = [], de, en] of direction[name]) {
      assert(keys.indexOf(k) > previous, "Out-of-order or missing scene " + k);
      previous = keys.indexOf(k);
      for (const ref of links) {
        const [film, i] = Array.isArray(ref) ? ref : [name, ref];
        const list = [...fieldnotes[film].sources, ...(scenes[film].sources ?? [])];
        assert(list[i]?.[1].startsWith("https://"), "Missing reference for " + k);
      }
      if (de || en) {
        assert(de && spoken.de[k].line.includes(de), "German cue " + k);
        assert(en && spoken.en[k].line.includes(en), "English cue " + k);
      }
    }
    for (const lang of ["de", "en"]) {
      // Camera and gesture cues refer to the displayed script. For
      // example "Baby shoes" at the start of a sentence is case-sensitive.
      for (const [k, item] of Object.entries(messages[lang].cues ?? {})) {
        const words = typeof item === "string" ? [item] : Object.values(item);
        const lines = typeof item === "string" ? keys : [k];
        for (const phrase of words) {
          assert(lines.some(key => spoken[lang][key]?.line.includes(phrase)), [name, lang, k, phrase].join(" / "));
        }
      }
      const voices = box + "voice/" + lang + "/";
      assert.deepEqual((await readdir(voices)).filter(file => file.endsWith(".mp3")).sort(), keys.map(key => key + ".mp3").sort());
      assert.deepEqual(Object.keys(marks[lang]), keys);
      assert.deepEqual(Object.keys(lengths[lang]), keys);
      // Put each take on a 25 fps clock with one normal breath between
      // takes. Actual Web Audio clock boundaries still need a playback pass.
      let begin = 1;
      const lines = [], changes = [], fps = 25;
      for (const key of keys) {
        const { line, seconds } = spoken[lang][key];
        const id = name + "/" + lang + "/" + key;
        assert.equal(messages[lang][key], line, "Script and recording differ at " + id);
        assert.equal(lengths[lang][key], seconds, id);
        assert(seconds > 0 && line.trim(), id);
        const timing = marks[lang][key];
        assert.equal(timing.length, line.match(/\S+/gu).length, id);
        // The aligner may give two adjacent words the same onset.
        for (const [i, stamp] of timing.entries()) {
          assert(Number.isInteger(stamp) && stamp >= (timing[i - 1] ?? 0) && stamp / 100 <= seconds, id);
        }
        lines.push({ key, begin, offset: 0 });
        changes.push({ key, n: Math.round(begin * fps), text: line });
        begin += seconds + .85;
      }
      const cues = { fps, lines, changes, end: Math.round(begin * fps) };
      const captions = printCaptions(cues, spoken[lang], marks[lang], lang);
      // A caption may wrap, but keep the name of the object or the
      // complete amount on screen for the same reading beat.
      const phrases = lang === "de"
        ? ["Noras öffentlichen Schlüssel", "letzten Hochwasser", "gewöhnlichem Stein", "derselben Arbeitszeit", "21 Millionen Bitcoin"]
        : ["through that flock", "its neighbours", "hours of work", "21 million bitcoin"];
      const rows = captions.map(({ text }) => text.replaceAll("\n", " "));
      const transcript = rows.join(" ");
      for (const phrase of phrases) {
        const occurrences = text => text.split(phrase).length - 1;
        const intact = rows.reduce((sum, row) => sum + occurrences(row), 0);
        assert.equal(intact, occurrences(transcript), name + " · split caption at " + phrase);
      }
      for (const { key, text, n, end } of captions) {
        const row = text.split("\n");
        // The wrapper aims for 39 and allows a 40th character to keep a phrase together.
        assert(row.length <= 2 && row.every(line => line.length <= 40), key + " · " + text);
        assert(text.length * fps <= (end - n) * 20, key + " · " + text);
      }
    }
  });
}
