import assert from "node:assert/strict";
import { readdir } from "node:fs/promises";

// The dialogue is also embedded in the native work. A consistent set of old
// recordings, captions and timings alone would miss a changed spoken line.
export async function scriptAt(source) {
  const files = await readdir(source, { recursive: true });
  for (const leaf of ["words.js", "lines.js", "spoken.js", "film/text.js", "film/words.js"]) {
    if (!files.includes(leaf)) continue;
    const script = await import("../" + source + leaf);
    if (!script.told) continue;
    const messages = Object.values(script).find(value => value.de?.[script.told[0]] && value.en?.[script.told[0]]);
    assert(messages, source + leaf);
    return { messages, order: script.told };
  }
  assert.fail("Cannot find the film script for " + source);
}

// A proof may be read before the studio has finished the recordings.
// The released book still reads back the lines from the finished takes.
export async function manuscript(name) {
  const { messages, order } = await scriptAt("src/" + name + "/");
  const language = lang => Object.fromEntries(order.map(key => [key, { line: messages[lang][key] }]));
  return { de: language("de"), en: language("en") };
}
