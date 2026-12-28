// Render every address on the timeline, including the last frame.
// Keep the full diagnostics local. No metadata or artwork is uploaded.
import { mkdir,writeFile,rename } from "node:fs/promises";
import { parseArgs } from "node:util";
import { build } from "esbuild";
import { chromium } from "playwright";

const {values,positionals}=parseArgs({allowPositionals:true,options:{
  calm:{type:"boolean"},rate:{type:"string"},from:{type:"string"},to:{type:"string"},
  help:{type:"boolean",short:"h"}
}});
if(values.help||!positionals.length){
  console.log("node tools/math/inspect-frames.js [--calm] [--rate 10] [--from 62 --to 78] m13b04");
  console.log("Auswahl nach Werk, Thema, Klasse, film, drawing oder primer. Vollständiges Szenenbuch benötigt.");
  process.exit();
}
const options={rate:Number(values.rate??10),calm:!!values.calm};
for(const key of ["from","to"])if(values[key]!==undefined){
  const t=Number(values[key].replace(",","."));
  if(!Number.isFinite(t)||t<0)throw RangeError("Zeitangabe prüfen");
  options[key]=t;
}
const file=new URL("../../.look/math/scenes.html",import.meta.url);
const out=new URL("frames/",file);
const suffix=[options.rate,options.calm?"calm":"run",options.from,options.to]
  .filter(v=>v!==undefined).join("-");
await mkdir(out,{recursive:true});
const browser=await chromium.launch();
const errors=[];
try{
  const page=await browser.newPage({locale:"de",reducedMotion:options.calm?"reduce":"no-preference"});
  page.on("pageerror",error=>errors.push(String(error)));
  page.on("requestfailed",req=>errors.push(req.url()));
  await page.goto(file.href);
  const {outputFiles}=await build({
    stdin:{contents:'import {inspectFrames} from "./frame-probe.js";globalThis.checkFrames=inspectFrames;',
      resolveDir:import.meta.dirname},bundle:true,format:"iife",write:false,target:"es2022"
  });
  await page.addScriptTag({content:outputFiles[0].text});
  const list=await page.evaluate(async()=>{
    await Promise.all(['500 32px Fraunces','500 32px Plex'].map(name=>document.fonts.load(name)));
    await document.fonts.ready;
    return JSON.parse(document.getElementById("data").textContent);
  });
  const targets=new Set();
  for(const key of positionals){
    const works=list.filter(w=>[w.id,w.topic,w.topic.slice(0,-1),w.primer?"primer":w.kind].includes(key));
    if(!works.length)throw Error("Keine Stellen im Szenenbuch für "+key);
    for(const w of works)targets.add(w);
  }
  const clipped=options.from!==undefined||options.to!==undefined;
  if(clipped&&[...targets].some(w=>w.kind!=="film"))throw Error("Zeitgrenzen nur für Filme angeben");
  const totals={frames:0,labels:0,returns:0,runs:0,hints:0,failures:0};
  for(const work of targets){
    const row=await page.evaluate(([w,opts])=>globalThis.checkFrames(w,opts),[work,options]);
    for(const key of Object.keys(totals))totals[key]+=row[key];
    const dest=new URL(work.id+"-"+suffix+".json",out),tmp=new URL(dest.href+".partial");
    await writeFile(tmp,JSON.stringify(row));await rename(tmp,dest);
    console.log(row.id+" · "+row.frames+" Bilder · "+row.hints+" Hinweise · "+row.failures+" Fehler"+
      (options.calm?" · "+row.runs+" Bewegungsfolgen":""));
  }
  console.log(totals);
  if(errors.length)throw Error(errors.join("\n"));
  if(totals.failures)process.exitCode=1;
}finally{await browser.close();}
