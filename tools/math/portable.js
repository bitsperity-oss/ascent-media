// Build only the local paper companions. They contain their own fonts,
// licences and response logic. They do not embed a player or any parcels.
import { readFile,mkdir,writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { createHash } from "node:crypto";
import { build,transform } from "esbuild";
import { embedFonts } from "./embedded-fonts.js";

const read=path=>readFile(new URL(path,import.meta.url),"utf8");
const policy=code=>"'sha256-"+createHash("sha256").update(code).digest("base64")+"'";
const normalize=text=>text.replaceAll("\r\n","\n");

export async function portableBook({contents,title,help,extra=[]}){
  if(/[<>&]/.test(title+help))throw Error("Text ohne HTML erwartet.");
  const {outputFiles}=await build({
    stdin:{contents,resolveDir:fileURLToPath(new URL(".",import.meta.url))},
    bundle:true,format:"iife",write:false,target:"es2022",minify:true,charset:"utf8"
  });
  const script=normalize(outputFiles[0].text);
  const bank=await readFile(new URL("../../shared/math/audio/six/tal.ogg",import.meta.url),"base64");
  const cssFiles=["./player.css","./guide.css","../../shared/math/stage/illustration.css",
    "../../shared/math/stage/detail.css","../../shared/math/stage/formula-reader.css","./primer.css","./lernprobe/walk.css",...extra];
  const styles=(await Promise.all(cssFiles.map(read))).join("\n");
  const {code}=await transform(styles,{loader:"css",minify:true,charset:"utf8"});
  const css=normalize(await embedFonts(code));
  if(/<\/script/i.test(script)||/<\/style/i.test(css))throw Error("Unerwartetes Ende im Arbeitsheft");
  const csp="default-src 'none'; script-src "+policy(script)+"; style-src "+policy(css)+
    "; font-src data:; img-src data:; form-action 'none'; base-uri 'none'";
  const license=(await read("../../LICENSE")).replaceAll("--","—");
  return `<!doctype html>
<html lang="de">
<meta charset="utf-8">
<meta http-equiv="Content-Security-Policy" content="${csp}">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<link rel="icon" href="data:,">
<title>Mathematik im Tal · ${title}</title>
<style>${css}</style>
<main id="library">
<div class="topline"><h1>Mathematik im Tal</h1></div>
<section id="guide"></section>
<noscript>Für die Eingaben und Zeichnungen brauchst du einen Browser mit JavaScript. ${help}</noscript>
<footer class="warm-source">Ascent · Klasse 6 · bitsperity 2026 · Inhalte CC BY 4.0 · Code MIT</footer>
</main>
<!-- https://github.com/bitsperity-oss/ascent-media · https://creativecommons.org/licenses/by/4.0/
${license}-->
<script id="audio-tal" type="application/octet-stream">${bank}</script>
<script>${script}</script>
</html>
`;
}

export async function saveBook(filename,html){
  const dir=new URL("../../.look/math/Klasse6/",import.meta.url);
  await mkdir(dir,{recursive:true});
  await writeFile(new URL(filename,dir),html);
  console.log(fileURLToPath(new URL(filename,dir)),"·",Math.ceil(Buffer.byteLength(html)/1024),"KiB");
}
