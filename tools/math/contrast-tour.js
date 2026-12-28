// Exercise the real Canvas text hook independently of a specific edition.
import assert from "node:assert/strict";
import { chromium } from "playwright";
import { contrastMeter } from "./contrast.js";
import { installInk } from "./ink.js";
import { inkHints } from "./film-probe.js";

const browser=await chromium.launch();
try{
  const page=await browser.newPage();
  await page.setContent('<section class="film-panel"><canvas width="1000" height="740" style="width:500px"></canvas></section>');
  const meter=await page.evaluateHandle(contrastMeter);
  const recorder=await page.evaluateHandle(installInk,{film:true,meter});
  const sample=await page.evaluate(rec=>{
    const canvas=document.querySelector("canvas"),g=canvas.getContext("2d");
    g.fillStyle="#000";g.fillRect(0,0,1000,740);
    g.font="40px monospace";g.textAlign="center";g.textBaseline="middle";
    // The white stripe runs through the bounding box but between the letters.
    g.fillStyle="#fff";g.fillRect(466,0,68,90);
    g.fillText("II        II",500,45);
    // The next stripe goes through two letters.
    g.fillRect(500,100,200,90);
    g.fillText("XXXX",500,145);
    g.fillStyle="#fff8";g.fillText("Glas",500,243);
    g.save();
    g.translate(230,366);g.rotate(-.8);g.scale(-1.5,1.5);
    g.fillStyle="#fff";g.fillText("A B",0,0,54);
    g.restore();
    g.font="bold 40px monospace";g.fillStyle="#555";g.fillText("Holz",500,525);
    g.globalAlpha=.6;g.fillText("Einblenden",500,614);
    g.globalAlpha=1;g.fillStyle=g.createLinearGradient(0,0,1000,0);
    g.fillText("Verlauf",500,690);
    // Subsequent layers do not retroactively improve the measurement.
    g.fillStyle="#fff";g.fillRect(0,0,1000,740);
    const result=rec.sample(canvas);
    rec.close();g.fillText("Nachlauf",0,0);
    return result;
  },recorder);
  await recorder.dispose();
  await meter.dispose();
  const {ink}=sample;
  assert.equal(ink.length,7);
  assert.equal(sample.ratio,.5);
  assert.equal(ink[0].contrast.min,21);
  assert.equal(ink[1].contrast.low,1);
  assert.ok(ink[2].contrast.median>5.9&&ink[2].contrast.median<6);
  assert.ok(ink[3].rotated);
  assert.equal(ink[3].contrast.low,21);
  assert.equal(ink[4].contrast.bold,true);
  assert.equal(ink[5].contrast,undefined);
  assert.equal(ink[6].contrast,undefined);
  const {faint,checked}=inkHints(sample);
  assert.equal(checked,5);
  assert.deepEqual(faint.map(v=>[v.text,v.goal]),[["XXXX",4.5],["Holz",3]]);
  console.log("Kontrastmessung im Browser geprüft. Maske, Durchsicht, Größe, Drehung und Ebenen stimmen.");
}finally{
  await browser.close();
}
