// Measure selected cuts in the real Ascent player. Reports stay in .look/.
import { parseArgs } from "node:util";
import { mkdir,writeFile,rename } from "node:fs/promises";
import { chromium } from "playwright";
import { player } from "./server.js";
import { load } from "../../vision/mathematik/plan.mjs";
import { inspectFilm,cutHints } from "./film-probe.js";

const {values,positionals}=parseArgs({allowPositionals:true,options:{
  device:{type:"string",multiple:true},calm:{type:"boolean"},contrast:{type:"boolean"},layers:{type:"boolean"},at:{type:"string"},help:{type:"boolean",short:"h"}
}});
if(values.help||!positionals.length){
  console.log("npm run math:inspect -- [--device phone] [--calm] [--contrast] [--layers] [--at 17.9,25] m08d01 [Film, Thema oder Klasse …]");
  process.exit();
}
const devices={desktop:[1280,800],phone:[390,844],narrow:[320,640],wide:[844,390],mini:[667,375],pad:[820,713]};
const targets=values.device??["desktop","phone"];
for(const d of targets)if(!Object.hasOwn(devices,d))throw Error("Gerät aus "+Object.keys(devices).join(", ")+" wählen");
const years=load().years;
const films=new Set();
for(const q of positionals){
  const subset=years.flatMap(y=>y.topics.flatMap(t=>t.works.filter(w=>
    ["E","F"].includes(w.format)&&(q===w.id||q===t.id||q===String(y.grade)))));
  if(!subset.length)throw Error("Kein Film für "+q);
  for(const w of subset)films.add(w.id);
}
const base=".look/math/sight",mode=values.calm?"calm":"run";
const at=values.at?.split(",").map(Number)??[];
await mkdir(base,{recursive:true});
const browser=await chromium.launch();
const {server,address}=await player({preview:[...films]});
try{
  for(const id of films)for(const d of targets){
    const [width,height]=devices[d];
    const page=await browser.newPage({viewport:{width,height},locale:"de",hasTouch:d!=="desktop",
      reducedMotion:values.calm?"reduce":"no-preference"});
    const errors=[];
    page.on("pageerror",err=>errors.push(err.message));
    try{
      await page.goto(address+"?single#"+id);
      const frame=await (await page.waitForSelector("iframe")).contentFrame();
      await frame.locator(".script time").first().waitFor({state:"attached"});
      const shots=await inspectFilm(frame,{at,contrast:values.contrast,layers:values.layers,fractions:values.calm?[.85]:[.24,.82]});
      if(!shots.length)throw Error(id+" ohne Schnitte");
      const report=shots.map(cutHints);
      const path=base+"/"+id+"-"+d+"-"+mode+(at.length?"-sample":"")+".json";
      // A review can run while the next film is being measured.
      const pending=path+"."+process.pid+".part";
      await writeFile(pending,JSON.stringify(report));
      await rename(pending,path);
      console.log(path+" · "+report.length+" Schnitte");
      for(const r of report){
        if(r.extra>1)errors.push(r.at+" s · Überbreite "+r.extra+" px");
        if(r.bottom>r.viewport+1)console.log(r.at+" s · Leiste unterhalb des sichtbaren Bereichs");
        if(r.dense)console.log(r.at+" s · Text und Formel · "+r.fullRate+" Zeichen/s");
        for(const sample of r.probes){
          const {t,bugs,clips,overlaps,faint=[]}=sample;
          for(const hint of faint)console.log(t+" s · Kontrast prüfen · "+hint.text+" · "+hint.low.toFixed(2)+" / "+hint.goal);
          for(const hint of sample.covered??[])console.log(t+" s · verdeckte Schrift prüfen · "+hint.text+" · "+hint.lost+" / "+hint.core);
          if(bugs.length)errors.push(t+" s · "+bugs.join(", "));
          if(clips.length)console.log(t+" s · möglicherweise abgeschnitten",clips);
          if(overlaps.length)console.log(t+" s · mögliche Überlagerung",overlaps);
        }
      }
      if(errors.length){console.error(errors.join("\n"));process.exitCode=1;}
    }finally{await page.close();}
  }
}finally{await browser.close();server.close();}
