// Author checks for static exercise drawings and short explanations.
// Sample the real paint functions at a chosen CSS width without mounting
// the form. Separate browser tours cover grading, controls and resizing.
import { readFile,mkdir,writeFile,rename } from "node:fs/promises";
import { parseArgs } from "node:util";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";
import { exercises,exerciseSource } from "./exercise-source.js";
import { installInk } from "./ink.js";
import { layerProbe } from "./layers.js";
import { contrastMeter } from "./contrast.js";
import { inkHints } from "./film-probe.js";
import { fontFiles } from "../../shared/math/build.js";

export function sampleTimes(duration,frames,at=[],calm=false){
  if(!duration)return [0];
  if(calm)return [duration];
  if(at.length)return Array.from(new Set(at.filter(t=>t<=duration)));
  return Array.from({length:frames+1},(_,i)=>i===frames?duration:Math.round(duration*i/frames*1e6)/1e6);
}

// The browser receives a local font and one designated canvas. Use the
// classroom palette, letterboxing and DPR path also used by the player.
async function install(page,{width,ratio,layers}){
  await page.route("**/*",route=>route.abort());
  await page.setContent('<!doctype html><meta charset="utf-8"><canvas></canvas>');
  for(const path of fontFiles.filter(p=>p.endsWith(".woff2"))){
    const base64=(await readFile(new URL("../../"+path,import.meta.url))).toString("base64");
    const family=path.includes("fraunces")?"Fraunces":"Plex";
    await page.evaluate(async({family,base64})=>{
      const face=await new FontFace(family,"url(data:font/woff2;base64,"+base64+")",{weight:"100 900"}).load();
      document.fonts.add(face);
    },{family,base64});
  }
  const canvas=await page.evaluateHandle(({width,ratio})=>{
    const canvas=document.querySelector("canvas");
    canvas.style.width=width+"px";
    canvas.style.height=width/1.9+"px";
    const bounds=canvas.getBoundingClientRect();
    canvas.width=Math.round(bounds.width*ratio);
    canvas.height=Math.round(bounds.height*ratio);
    return canvas;
  },{width,ratio});
  const mask=layers?await page.evaluateHandle(layerProbe):null;
  const meter=await page.evaluateHandle(contrastMeter,{layers:mask});
  const recorder=await page.evaluateHandle(installInk,{drawing:canvas,meter});
  return {canvas,mask,recorder};
}

function listing(id){
  const steps=globalThis.examples.get(id);
  if(!steps)throw Error("Aufgaben fehlen in "+id);
  return steps.flatMap((step,i)=>{
    const clip=globalThis.drawing.drawingClip(step);
    return clip?[{step:i+1,title:step.title,duration:clip.duration}]:[];
  });
}

async function sample({id,step,times,canvas,recorder,ratio,mask,calm,png}){
  const {paintShot,drawingClip,sampleRecord}=globalThis.drawing;
  const source=globalThis.examples.get(id)[step-1];
  const clip=drawingClip(source);
  canvas.style.height=canvas.getBoundingClientRect().width/clip.aspect+"px";
  canvas.height=Math.round(canvas.getBoundingClientRect().height*ratio);
  const ctx=canvas.getContext("2d",{willReadFrequently:true});
  const {width:w,height:h}=canvas.getBoundingClientRect();
  const result=[];
  // These are display states. A custom answer without a literal solution
  // needs a separate work tour for its actual input-dependent branches.
  for(const phase of ["start","hilfe","erfolg"]){
    const record=sampleRecord(source,phase);
    for(const seconds of phase==="start"||clip.visible&&!clip.visible(record)?[0]:times){
      const shot=clip.frame(record,seconds,calm);
      const paint=()=>{
        ctx.setTransform(ratio,0,0,ratio,0,0);
        ctx.clearRect(0,0,w,h);
        paintShot(ctx,shot,w,h,ratio);
      };
      paint();
      const shotInk=recorder.sample(canvas);
      if(mask)await mask.compare(canvas,shotInk.ink,draw=>recorder.replay(draw,paint));
      result.push({phase,t:shot.t,...shotInk,png:png?canvas.toDataURL():undefined});
    }
  }
  return result;
}

export async function inspectDrawings(browser,ids,settings){
  const page=await browser.newPage({locale:"de",deviceScaleFactor:settings.ratio});
  const errors=[];
  page.on("pageerror",err=>errors.push(err.message));
  try{
    const handles=await install(page,settings);
    const content=settings.trial?await (await import("./lernprobe/source.js")).trialSource():
      settings.primer?await (await import("./primer/source.js")).primerSource():await exerciseSource(ids,{drawings:true});
    await page.addScriptTag({content});
    const rows=[];
    for(const id of ids){
      const list=await page.evaluate(listing,id);
      for(const row of list){
        if(settings.step&&settings.step!==row.step)continue;
        const times=sampleTimes(row.duration,settings.frames,settings.at,settings.calm);
        let samples;
        try{
          samples=await page.evaluate(sample,{id,step:row.step,times,...handles,
            ratio:settings.ratio,calm:settings.calm,png:settings.png});
        }catch(error){throw new Error(id+" · Schritt "+row.step+" · "+error.message,{cause:error});}
        const probes=samples.map(({phase,png,...s})=>({phase,...inkHints(s),png}));
        rows.push({id,...row,probes});
      }
    }
    await handles.recorder.evaluate(r=>r.close());
    if(errors.length)throw Error(errors.join("\n"));
    return rows;
  }finally{await page.close();}
}

async function options(){
  const {values,positionals}=parseArgs({allowPositionals:true,options:{
    width:{type:"string",default:"356"},ratio:{type:"string",default:"2"},
    frames:{type:"string",default:"8"},at:{type:"string"},step:{type:"string"},
    draft:{type:"boolean"},trial:{type:"boolean"},primer:{type:"boolean"},png:{type:"boolean"},calm:{type:"boolean"},layers:{type:"boolean"},help:{type:"boolean",short:"h"}
  }});
  if(values.help||!positionals.length){
    console.log("npm run math:drawings -- [--layers] [--frames 8] [--width 356] [--calm] 7F 8 m13k06");
    console.log("npm run math:drawings -- --draft --step 1 --at 0.3,1.6 --png m07k05");
    console.log("npm run math:drawings -- --primer --layers 7F/7C");
    console.log("npm run math:drawings -- --trial --layers 6");
    process.exit();
  }
  const {png,calm,layers,primer,trial}=values;
  if([primer,trial,values.draft].filter(Boolean).length>1)throw Error("Nur eine Quelle aus --draft, --primer oder --trial wählen");
  const ids=trial?(await import("./lernprobe/source.js")).trialIds(positionals):
    primer?(await import("./primer/source.js")).drawingIds(positionals):exercises(positionals,{draft:values.draft});
  const width=+values.width,ratio=+values.ratio,frames=+values.frames,step=values.step===undefined?0:+values.step;
  const at=values.at===undefined?[]:values.at.split(",").map(v=>v.trim()?Number(v):NaN);
  if(!(width>=100&&width<=1500&&ratio>0&&ratio<=2.5))throw Error("Bildbreite und Pixeldichte prüfen");
  if(!Number.isInteger(frames)||frames<1||frames>240||!at.every(t=>t>=0&&Number.isFinite(t)))
    throw Error("Anzahl der Zeitabschnitte oder einzelne Sekunden prüfen");
  if(!Number.isSafeInteger(step)||step<0||values.step!==undefined&&!step)throw Error("Schritte zählen ab eins");
  if(png&&ids.length!==1)throw Error("Für den Bildexport eine einzelne Werk-ID wählen");
  return {ids,settings:{width,ratio,frames,at,step,png,calm,layers,primer,trial}};
}

async function main(){
  const {ids,settings}=await options();
  const output=".look/math/drawings";
  await mkdir(output,{recursive:true});
  const suffix=[settings.width,settings.ratio,settings.calm?"calm":"run",settings.step||"all",
    settings.at.length?"at":"n"+settings.frames].join("-");
  const browser=await chromium.launch();
  const seen=new Set(),problems=[];
  let scenes=0,clips=0,frames=0,checked=0,traced=0,flags=0;
  try{
    for(let i=0;i<ids.length;i+=20){
      const group=ids.slice(i,i+20);
      const rows=await inspectDrawings(browser,group,settings);
      for(const id of group){
        const path=output+"/"+id+"-"+suffix;
        const list=rows.filter(r=>r.id===id);
        for(const row of list){
          seen.add(id);scenes++;
          if(row.duration)clips++;
          for(const probe of row.probes){
            frames++;
            const {phase,t,bugs,clips:crop,overlaps,faint=[],covered=[]}=probe;
            const key=[id,row.step,phase,t+" s"].join(" · ");
            checked+=probe.checked??0;traced+=probe.traced??0;
            if(bugs.length)problems.push(key+" · "+bugs.join(", "));
            if(crop.length+overlaps.length+faint.length+covered.length)flags++;
            if(probe.png){
              await writeFile(path+"-"+row.step+"-"+phase+"-"+t+".png",Buffer.from(probe.png.split(",")[1],"base64"));
              delete probe.png;
            }
          }
        }
        const file=path+".json",pending=file+"."+process.pid+".part";
        await writeFile(pending,JSON.stringify(list));
        await rename(pending,file);
        if(list.length)console.log(file+" · "+list.length+" Zeichnungen");
      }
    }
  }finally{await browser.close();}
  if(!scenes)throw Error("Keine statische Zeichnung oder kurze Erklärung in dieser Auswahl");
  console.log([seen.size+(settings.primer?" Einstiege":" Werke"),scenes+" Zeichnungen",clips+" Erklärungen",frames+" Bilder",checked+" Kontrastproben",
    traced+" Überdeckungsproben",flags+" Bilder zum Gegenlesen"].join(" · "));
  if(problems.length)throw Error([...new Set(problems)].join("\n"));
}

if(process.argv[1]===fileURLToPath(import.meta.url))await main();
