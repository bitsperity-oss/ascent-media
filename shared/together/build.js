// Builds one work of the series into works/<name>/: the shared star, fonts and style, then its own files, then its script.
import { existsSync } from "node:fs";
import { cp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { build } from "esbuild";
import { fieldnotes } from "./fieldnotes.js";

const root = fileURLToPath(new URL("../../", import.meta.url));

export async function bundle(name, { programmeDB = 0, ...options } = {}) {
  const [from, to] = [`${root}src/${name}`, `${root}works/${name}`];
  await rm(to, { recursive: true, force: true });
  await mkdir(to, { recursive: true });
  await cp(`${root}shared/together/public`, to, { recursive: true });
  await cp(`${root}shared/together/together.css`, `${to}/together.css`);
  await cp(`${from}/public`, to, { recursive: true });
  // Named differently in the sources, because Ascent takes every folder with a work.json for a work.
  if (existsSync(`${from}/about.json`)) await cp(`${from}/about.json`, `${to}/work.json`);
  else await writeFile(`${to}/work.json`, JSON.stringify({ name, title: name, summary: name, description: name, kind: "film", place: ["Technology"], languages: ["en", "de"], preview: "star.webp", minutes: 3, devices: ["phone", "desktop"], license: "MIT AND CC-BY-SA-4.0" }));
  // Set the file through Ascent's image loader. With an inline src, WebKit
  // tries the page address before the packed image is available.
  const page = await readFile(`${to}/index.html`, "utf8");
  const waiting = '<div id="together-wait"><img alt="" draggable="false"></div>';
  const light = '<script>document.querySelector("#together-wait img").src="star.webp"</script>';
  await writeFile(`${to}/index.html`, page.replace("<body>", `<body>\n${waiting}${light}`));
  const banner = { js: 'await document.querySelector("#together-wait img").decode().catch(() => {}); await new Promise((seen) => setTimeout(seen, 350));' };
  // Each work travels alone. Only its own two pages go in the parcel.
  const json = async (file, fallback) => existsSync(file) ? JSON.parse(await readFile(file, "utf8")) : fallback;
  const cues = await json(from + "/sound.json", []);
  if (cues.length) {
    await mkdir(to + "/sound");
    for (const cue of cues) {
      if (!/^[a-z0-9-]+$/.test(cue)) throw new Error("Unknown recording " + cue);
      await cp(root + "shared/together/recordings/" + cue + ".mp3", to + "/sound/" + cue + ".mp3");
    }
  }
  const define = {
    __FIELD_NOTE__: JSON.stringify(fieldnotes[name] ?? null),
    __WORDS_AT__: JSON.stringify(await json(from + "/timing.json", {})),
    __CUES__: JSON.stringify(cues),
    // A single, constant programme trim before the safety curve.
    // In particular a long silent ascent can keep its full dynamics.
    __PROGRAMME_HALF__: JSON.stringify(0.5 * 10 ** (programmeDB / 20)),
  };
  await build({ entryPoints: [`${from}/main.js`], outfile: `${to}/main.js`, bundle: true, minify: true, format: "esm", target: "es2022", legalComments: "eof", loader: { ".glsl": "text" }, banner, define, ...options });
}
