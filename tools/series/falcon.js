// The link in film 18 opens the very work shown on the mountain. Bundle
// its existing module tree for file:// screenings, including font and notices.
// There is no Ascent host here. Only pass along the reader's chosen language.
import assert from "node:assert/strict";
import { readFile, writeFile } from "node:fs/promises";
import { build } from "esbuild";

export const flight = "18-selbst-fliegen.html";

export async function packFlight(folder) {
  const src = "works/starlings/";
  const read = file => readFile(file, "utf8");
  const { outputFiles } = await build({
    entryPoints: [src + "main.js"], bundle: true, format: "esm", write: false, charset: "utf8",
    define: { "navigator.languages": "readerLanguages" },
    banner: { js: `const language = new URLSearchParams(location.search).get("language");
const readerLanguages = language === "de" || language === "en" ? [language] : navigator.languages;` },
  });
  const font = await readFile(src + "fonts/young.woff2");
  const style = (await read(src + "style.css")).replace("fonts/young.woff2", "data:font/woff2;base64," + font.toString("base64"));
  const credits = [
    "Such dir einen aus · Pick One · © 2026 bitsperity",
    "https://github.com/bitsperity-oss/ascent-media/tree/main/works/starlings",
    "For film 18, scripts and font bundled for offline use with language selection from the reader.",
    await read("LICENSE"), await read("LICENSE-CONTENTS"),
    "Young Serif · The Young Serif Project", await read(src + "fonts/OFL.txt"),
  ].join("\n\n");
  const html = (await read(src + "index.html"))
    .replace('<link rel="stylesheet" href="style.css">', () => "<style>\n" + style + "\n</style>")
    .replace('<script type="module" src="main.js"></script>', () =>
      '<script type="module">\n' + outputFiles[0].text + '\n</script>\n<script type="text/plain" id="credits">\n' + credits + '\n</script>');
  assert(html.includes("data:font/woff2") && !html.includes("src=") && !html.includes("url(fonts/"));
  await writeFile(folder + "/" + flight, html);
}
