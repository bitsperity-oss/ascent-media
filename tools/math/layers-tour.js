// Repaint a synthetic scene with several kinds of occlusion.
import assert from "node:assert/strict";
import { chromium } from "playwright";
import { installInk } from "./ink.js";
import { contrastMeter } from "./contrast.js";
import { layerProbe } from "./layers.js";
import { inkHints } from "./film-probe.js";

const browser=await chromium.launch();
try{
  const page=await browser.newPage();
  await page.setContent('<section class="film-panel"><canvas width="820" height="560"></canvas></section>');
  const layers=await page.evaluateHandle(layerProbe);
  const meter=await page.evaluateHandle(contrastMeter,{layers});
  const recorder=await page.evaluateHandle(installInk,{film:true,meter});
  const {sample,restored,rejected}=await page.evaluate(async({recorder,layers})=>{
    const canvas=document.querySelector("canvas"),g=canvas.getContext("2d");
    function paint(drift=0){
      g.clearRect(0,0,canvas.width,canvas.height);
      g.fillStyle="#000";g.fillRect(0,0,820,560);
      g.font="44px monospace";g.textAlign="center";g.textBaseline="middle";
      g.fillStyle="#fff";g.fillText("XXXX",410+drift,52);
      g.fillStyle="#123";g.fillRect(410,0,400,100);
      // The cover and ink have the SAME colour.
      g.fillStyle="#fff";g.fillText("Feld",410,140);
      g.fillRect(0,100,820,80);
      g.fillText("Schleier",410,219);
      g.fillStyle="#6734";g.fillRect(0,180,820,80);
      g.fillStyle="#fff";g.fillText("Gleich",410,300);
      g.fillStyle="#afc";g.fillText("Gleich",410,300);
      g.save();g.translate(410,390);g.scale(-1.3,1.3);g.rotate(.26);
      g.fillText("A B",0,0,52);g.restore();
      g.save();g.beginPath();g.rect(0,440,410,83);g.clip();
      g.fillText("HHHH",410,480);g.restore();
      g.fillStyle="#fff6";g.fillText("Glas",410,533);
    }
    const compare=(ink,draw)=>layers.compare(canvas,ink,fn=>recorder.replay(fn,draw));
    paint();
    const before=canvas.toDataURL(),sample=recorder.sample(canvas);
    await compare(sample.ink,paint);
    const restored=before===canvas.toDataURL();
    let rejected=false;
    try{await compare(sample.ink,()=>paint(6));}
    catch(e){rejected=e.message.includes("Bildaufbau");}
    paint();
    const cleanup=recorder.sample(canvas).ink.length===sample.ink.length;
    recorder.close();
    return {sample,restored:restored&&cleanup,rejected};
  },{recorder,layers});
  await Promise.all([recorder.dispose(),meter.dispose(),layers.dispose()]);
  assert.ok(restored&&rejected);
  const data=sample.ink.map(a=>a.layers);
  for(const k of [0,6])assert.ok(Math.abs(data[k].lost/data[k].core-.5)<.05);
  for(const k of [1,3])assert.ok(data[k].lost/data[k].core>.95);
  for(const k of [2,4,5])assert.equal(data[k].lost,0);
  assert.equal(data[7],undefined);
  assert.deepEqual(inkHints(sample).covered.map(a=>a.text),["XXXX","Feld","Gleich","HHHH"]);
  console.log("Ebenenprobe mit Halbdeckung, identischen Farben, doppelter Schrift, Drehung und Beschnitt bestanden.");
}finally{await browser.close();}
