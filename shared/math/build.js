// Math works share code at build time only. Every finished folder plays by itself.
import { readFile,writeFile,mkdir } from "node:fs/promises";
import { dirname,join } from "node:path";
import { fileURLToPath } from "node:url";
import { build } from "esbuild";
import { readWorkJson } from "@bitsperity/ascent-work";
import { load,catalog } from "../../vision/mathematik/plan.mjs";

const root=fileURLToPath(new URL("../../",import.meta.url));
const dir=join(root,"shared/math");
const plan=load();
const metadata=new Map(catalog(plan).works.map(w=>[w.name,w]));
const pad=n=>String(n).padStart(2,"0");
const items=new Map();
for (const topic of [...plan.bridges,...plan.years.flatMap(y=>y.topics)]) {
  topic.works.forEach((w,i)=>{
    const format=plan.formats[w.format];
    items.set(w.id,{topic:topic.id,number:pad(i+1),total:pad(topic.works.length),kind:format.name,seconds:w.seconds,format:w.format});
  });
}
const fontFiles=["fraunces.woff2","plex-sans.woff2","OFL-Fraunces.txt","OFL-IBM-Plex.txt"];
function escape(s) {
  return String(s).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll('"',"&quot;");
}
export function descriptor(id,summary,description) {
  const part=metadata.get(id);
  if (!part) throw new RangeError("Kein Mathematikwerk "+id);
  const about={...part,summary:{de:summary},description:{de:description},languages:["de"],preview:"preview.jpg",
    devices:["phone","desktop"],license:"MIT AND CC-BY-4.0 AND OFL-1.1"};
  readWorkJson(JSON.stringify(about));
  return about;
}

export async function bundle(id,{draft=false}={}) {
  const info=items.get(id);
  if(!info) throw new RangeError("Unbekanntes Werk "+id);
  const from=join(root,"src",id), to=join(root,"works",id);
  const about=await readFile(join(from,"about.json"),"utf8");
  const checked=readWorkJson(about);
  const expected=metadata.get(id);
  if(checked.name!==id || checked.duration!==info.seconds || checked.type!==expected.kind ||
    checked.place.join("/")!==expected.place.join("/") || !checked.topics.includes(expected.tags[0])) {
    throw new Error(id+" widerspricht dem Werkplan");
  }
  const attrs=Object.entries(info).map(([k,v])=>'data-'+k+'="'+escape(v)+'"').join(" ");
  const html=[
    "<!doctype html>",'<html lang="de">','<meta charset="utf-8">',
    '<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">',
    "<title>"+escape(expected.title.de)+"</title>",
    '<link rel="stylesheet" href="style.css">',
    "<main "+attrs+"></main>",'<script src="main.js" type="module"></script>','</html>',''
  ].join("\n");
  const result=await build({entryPoints:[join(from,"main.js")],bundle:true,format:"esm",target:"es2022",
    minify:true,write:false,outfile:join(to,"main.js"),external:["*.woff2"],legalComments:"eof"});
  const script=result.outputFiles.find(f=>f.path.endsWith("main.js"));
  const css=result.outputFiles.find(f=>f.path.endsWith("main.css"));
  const style=await readFile(join(dir,"stage/style.css"),"utf8");
  const files=new Map([["index.html",html],["work.json",about],["main.js",script.contents],["style.css",style+(css?.text??"")]]);
  for(const name of fontFiles) files.set("fonts/"+name,await readFile(join(root,"shared/together/public/fonts",name)));
  if(!draft) files.set(checked.preview,await readFile(join(from,checked.preview)));
  for(const [name,data] of files) {
    const path=join(to,name);
    await mkdir(dirname(path),{recursive:true});
    await writeFile(path,data);
  }
  return to;
}
