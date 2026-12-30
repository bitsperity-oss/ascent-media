// Produce one distributable HTML file, never a new catalogue work.
import {readFile} from "node:fs/promises";
import {fileURLToPath} from "node:url";
import {createHash} from "node:crypto";
import {gzipSync} from "node:zlib";
import {build,transform} from "esbuild";
import {SHELL} from "@bitsperity/ascent-engine/window";
import {load} from "../../../vision/mathematik/plan.mjs";
import {saveBook} from "../portable.js";
import {collect} from "./collect.js";
import {covers} from "./covers.js";
import {archive} from "./archive.js";

export const filename="Klasse-6.html";
const read=path=>readFile(new URL(path,import.meta.url),"utf8").then(s=>s.replaceAll("\r\n","\n"));
const sdk=import.meta.resolve("@bitsperity/ascent-engine/window");
const hash=text=>"'sha256-"+createHash("sha256").update(text).digest("base64")+"'";
async function bundle(path,format){
  const built=await build({entryPoints:[fileURLToPath(new URL(path,import.meta.url))],
    bundle:true,format,write:false,target:"es2022",minify:true,charset:"utf8"});
  return built.outputFiles[0].text.replaceAll("\r\n","\n");
}
async function style(){
  const files=["../player.css","../guide.css","../../../shared/math/stage/illustration.css",
    "../../../shared/math/stage/detail.css","../../../shared/math/stage/formula-reader.css","../primer.css",
    "../lernprobe/walk.css","../wochen/weeks.css","../uebungen/desk.css","./library.css"];
  // Load both fonts from the first parcel, including for the paper editions.
  const text=(await Promise.all(files.map(read))).join("\n").replace(/@font-face\{[^}]*\}/g,"");
  return (await transform(text,{loader:"css",minify:true,charset:"utf8"})).code;
}
export async function edition({entries,hashes,recordings=new Map()}){
  const [script,reader,css,map,press,paper,license,apache]=await Promise.all([
    bundle("./boot.js","iife"),bundle("./reader.js","iife"),style(),bundle("../guide-map.js","esm"),read("../heft/press.js"),
    read("../heft/book.css"),read("../../../LICENSE"),read(new URL("../LICENSE",sdk))
  ]);
  if(/<\/script/i.test(script+press)||/<\/style/i.test(css+paper))throw Error("Unerwartete HTML-Grenze.");
  entries.set("map",Buffer.from(map));
  entries.set("reader",Buffer.from(reader));
  entries.set("paper",Buffer.from(JSON.stringify({css:paper,press})));
  const data=archive(entries,{group:id=>/^m(?:\d\d[a-l]|v)\d\d$|^heft\//.test(id)});
  // Long thinking pauses contain repeated Opus packets. Compress each
  // voice separately when worthwhile. Only open the selected recording.
  const audio=Array.from(recordings,([id,bytes])=>{
    if(!/^(?:tal|m06[a-l]\d\d)$/.test(id))throw Error("Tonspur unbekannt.");
    const packed=id==="tal"?bytes:gzipSync(bytes);
    const gzip=packed.length+2048<bytes.length;
    return '<script id="audio-'+id+'" type="application/octet-stream"'+(gzip?" data-gzip":"")+'>'+
      (gzip?packed:bytes).toString("base64")+'</script>';
  }).join("\n");
  const shim=SHELL.match(/<script>([\s\S]+?)<\/script>/)[1];
  // Blob documents inherit the host policy. The SDK's own bootstrap needs
  // indirect eval and its work.invalid base. Its sandbox stays unchanged.
  const scripts=[script,reader,press,shim].map(hash).concat([...hashes]);
  const csp="default-src 'none'; script-src "+scripts.join(" ")+" 'unsafe-eval' blob:; "+
    "style-src 'unsafe-inline' blob:; img-src data: blob:; media-src data: blob:; font-src data: blob:; "+
    "connect-src data: blob:; worker-src blob:; base-uri https://work.invalid/; form-action 'none'; frame-src blob:";
  const credits=(license+"\n@bitsperity/ascent-engine · Apache-2.0\n"+apache).replaceAll("--","—");
  return `<!doctype html>
<html lang="de">
<meta charset="utf-8">
<meta http-equiv="Content-Security-Policy" content="${csp}">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<link rel="icon" href="data:,">
<title>Mathematik im Tal · Klasse 6 · Ascent</title>
<style>${css}</style>
<main id="library">
<header class="catalogue">
  <a class="brand" href="#jahr">Ascent · Science → Mathematics</a>
  <nav id="overview" aria-label="Mathematik im Tal">
    <a href="#jahr">Klasse 6</a><a href="#wochen/6">Wochen</a>
    <a href="#lernprobe">Lernproben</a><a href="#werkstatt">Werkstatt</a>
    <a href="#heft">Hefte</a><a href="#tal/6">Jahreskarte</a><a href="#suche">Suche</a>
  </nav>
</header>
<section id="guide">
  <h1>Mathematik im Tal</h1>
  <p id="wait" role="status">Die Werke werden auf diesem Gerät ausgepackt …</p>
  <noscript>Öffne diese Datei in einem Browser mit JavaScript. Für den ersten Versuch kannst du 24 Bohnen auf vier Schalen verteilen. Wie zeigst du, dass keine fehlt?</noscript>
</section>
<footer class="imprint">Klasse 6 · bitsperity 2026 · Inhalte CC BY 4.0 · Code MIT · Ascent-Fenster Apache 2.0</footer>
</main>
<section id="show" hidden>
<nav id="bar" aria-label="Wiedergabe"><button id="leave"></button><span id="current"></span><button id="skip"></button></nav>
<div id="mount"></div>
</section>
<p id="error" role="alert"></p>
<!-- https://github.com/bitsperity-oss/ascent-media · https://creativecommons.org/licenses/by/4.0/
${credits}-->
<script id="data" type="application/octet-stream">${data.toString("base64")}</script>
${audio}
<script>${script}</script>
</html>
`;
}

export async function year(plan=load()){
  const data=await collect(plan);
  await covers(data.entries);
  return edition(data);
}
if(process.argv[1]===fileURLToPath(import.meta.url))await saveBook(filename,await year());
