// The book compiles one entry at a time. Compare its pictures with the
// complete local player module, including a position *between* keyframes.
import assert from "node:assert/strict";
import { chromium } from "playwright";
import { primerSource,drawingIds } from "./primer/source.js";

const ids=drawingIds(process.argv.slice(2));
const browser=await chromium.launch();
const errors=[];
try{
  const page=await browser.newPage({locale:"de"});
  page.on("pageerror",error=>errors.push(String(error)));
  page.on("requestfailed",req=>errors.push(req.url()));
  await page.goto(new URL("../../.look/math/scenes.html",import.meta.url).href);
  await page.addScriptTag({content:await primerSource()});
  let frames=0;
  for(let i=0;i<ids.length;i+=18){
    const checked=await page.evaluate(async rows=>{
      await document.fonts.ready;
      const {paintShot,sampleRecord,drawingClip}=globalThis.drawing;
      const canvas=document.createElement("canvas");
      const ctx=canvas.getContext("2d",{willReadFrequently:true});
      const width=504;
      const paint=shot=>{
        canvas.width=width;
        canvas.height=Math.round(width*(shot.height??400)/(shot.width??760));
        paintShot(ctx,shot,width,canvas.height);
        return new Uint32Array(ctx.getImageData(0,0,width,canvas.height).data.buffer);
      };
      let count=0;
      for(const id of rows){
        const demo=globalThis.ascentPrimer(id);
        const step=globalThis.examples.get(id)[0];
        const clip=drawingClip(step);
        if(clip.duration!==demo.entries[0].duration)throw Error(id+" · Dauer");
        for(const [phase,f,calm] of [["start",0,false],["hilfe",1,false],["erfolg",.417,false],
          ["erfolg",1,false],["erfolg",0,true]]){
          const t=f*clip.duration;
          const {shot}=demo.view({step:1,phase,t,calm});
          const reference=clip.frame(sampleRecord(step,phase),t,calm);
          if(shot.t!==reference.t||shot.alt!==reference.alt)throw Error(id+" · "+phase+" · Zeitpunkt und Lesefassung");
          const a=paint(reference),b=paint(shot);
          if(a.length!==b.length||a.some((pixel,k)=>b[k]!==pixel)){
            const at=a.findIndex((pixel,k)=>b[k]!==pixel);
            throw Error(id+" · "+phase+" · "+t+" s · anderes Bild bei "+at%width+", "+Math.floor(at/width));
          }
          count++;
        }
      }
      return count;
    },ids.slice(i,i+18));
    frames+=checked;
  }
  assert.equal(frames,ids.length*5);
  assert.deepEqual(errors,[]);
  console.log(ids.length+" Einstiege · "+frames+" gleiche Bilder und Beschreibungen");
}finally{await browser.close();}
