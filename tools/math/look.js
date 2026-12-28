// Tour in the real, locked Ascent window. Also renders a cover directly from the tested title.
import { chromium } from "playwright";
import assert from "node:assert/strict";
import { mkdir,readFile,writeFile } from "node:fs/promises";
import { installInk,inspectStep } from "./ink.js";
import { stepHints,invalidFilmText } from "./film-probe.js";
import { contrastMeter } from "./contrast.js";
import { existsSync } from "node:fs";
import { player } from "./server.js";
import { bundle } from "../../shared/math/build.js";
import { load } from "../../vision/mathematik/plan.mjs";

const plan=load();
const ids=process.argv.slice(2).filter(s=>!s.startsWith("--"));
const cover=process.argv.includes("--cover");
const compact=process.argv.includes("--compact");
const contrast=process.argv.includes("--contrast");
const inspectTasks=contrast||process.argv.includes("--ink");
const deep=process.argv.includes("--deep");
const inspect=process.argv.filter(s=>s.startsWith("--at=")).flatMap(s=>s.slice(5).split(",").map(Number));
if(inspect.some(t=>!Number.isFinite(t)||t<0))throw Error("Prüfzeit in Sekunden angeben");
const all=[...plan.bridges,...plan.years.flatMap(y=>y.topics)].flatMap(t=>t.works);
if(!ids.length || ids.some(id=>!all.some(w=>w.id===id))) throw new Error("Werk-ID angeben");
const {server,address}=await player({preview:ids});
const errors=[];
const browser=await chromium.launch({args:["--disable-features=IsolateSandboxedIframes"]});
const sizes={desktop:[1280,800],phone:[390,844]};
const cases=Object.keys(sizes).flatMap(size=>["de","en"].flatMap(lang=>[true,false].map(calm=>({size,lang,calm}))));
async function tour(id,{size,lang,calm}){
  const [width,height]=sizes[size];
  const context=await browser.newContext({viewport:{width,height},locale:lang,hasTouch:size==="phone",reducedMotion:calm?"reduce":"no-preference"});
  const page=await context.newPage();
  const key=size+"-"+lang+(calm?"-calm":"");
  const primary=lang==="de"&&!calm;
  page.setDefaultTimeout(14000);
  page.on("pageerror",error=>errors.push(id+" "+key+" "+error.message));
  page.on("console",msg=>{if(msg.type()==="error") errors.push(id+" "+key+" "+msg.text());});
  const work=all.find(w=>w.id===id);
  const movie=["F","E"].includes(work.format);
  const trace=inspectTasks&&!movie;
  if(trace&&contrast)await page.addInitScript(contrastMeter,{publish:true});
  if(trace)await page.addInitScript(installInk);
  const phases=[];
  let frame;
  async function measure(phase){
    if(!trace||!frame)return;
    for(const sample of await frame.evaluate(inspectStep,phase)){
      const hints=stepHints(sample);
      if(hints.bugs.length)errors.push([id,key,sample.phase,...hints.bugs].join(" · "));
      phases.push(hints);
    }
  }
  async function snap(label){
    await measure(label);
    // All eight contexts still play the real tour, including the ink
    // and contrast probes. Only the two primary views need copies of
    // every frame on disk. Keep failures even in secondary contexts.
    if(!compact||primary||label==="error"){
      await page.screenshot({path:".look/"+id+"/"+key+"-"+label+".png"});
    }else{
      await page.evaluate(()=>new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(done))));
    }
  }
  try{
    await page.goto(address+"?single&language="+lang+"#"+id);
    frame=await (await page.waitForSelector("iframe")).contentFrame();
    await frame.locator("main h1").waitFor();
    await frame.evaluate(async()=>{ await document.fonts.ready; await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))); });
    assert.equal(await frame.locator("main h1").innerText(),work.title);
    const sizeSeen=await frame.evaluate(()=>[innerWidth,innerHeight]);
    assert.deepEqual(sizeSeen,[width,height]);
    const bounds=async()=> {
      await measure("bounds");
      const bad=await frame.evaluate(()=>[document.documentElement.scrollWidth,innerWidth]);
      assert.ok(bad[0]<=bad[1]+1,"Überbreite "+id+" "+bad);
    };
    await bounds();
    const jump=async t=>{
      await frame.locator('[aria-label="Filmzeit"]').evaluate((range,value)=>{
        range.value=value;
        range.dispatchEvent(new Event("input",{bubbles:true}));
      },t);
      await frame.evaluate(()=>new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(done))));
    };
    let cues;
    assert.ok((await frame.locator(".intent").innerText()).trim().length>20,id+" · Einstieg fehlt");
    assert.equal(await frame.locator(".intent").isVisible(),true);
    if(movie){
      assert.equal(await frame.locator("main").getAttribute("data-playing"),"false");
      if(primary)await snap("einstieg");
      await frame.getByRole("button",{name:"Film starten",exact:true}).click();
      await frame.locator('.film-nav button[aria-label="Pause"]').click();
      cues=await frame.locator(".script time").allTextContents();
      assert.ok(cues.length>1);
      assert.ok(!invalidFilmText(await frame.locator(".script").textContent()),id+" · Unlesbarer Filmtext im Transkript");
      const target=Number(await frame.locator("main").getAttribute("data-cover"))||Math.min(work.seconds/3,10);
      await jump(target);
    }
    await snap("start");
    if(primary&&size==="desktop"&&cover){
      await page.screenshot({path:"src/"+id+"/preview.jpg",type:"jpeg",quality:70});
    }
    const test="src/"+id+"/tour.js";
    if((primary||deep)&&existsSync(test)) {
      const {default:probe}=await import("../../"+test);
      await probe({page,frame,size,snap,assert,jump,bounds});
    }
    if(movie) {
      if(primary){
        for(const [i,t] of cues.entries()){
          const [m,s]=t.split(":").map(Number);
          await jump(60*m+s+0.5);
          assert.equal(await frame.locator("main").getAttribute("data-cue"),String(i));
          await bounds();
          if(cues.length<=14 || i%Math.ceil(cues.length/12)===0 || process.argv.includes("--all-cues"))
            await snap("cut"+String(i).padStart(2,"0"));
        }
        for(const t of inspect){
          assert.ok(t<work.seconds,"Prüfzeit hinter dem Filmende");
          await jump(t);
          await bounds();
          await snap("at"+t);
        }
      }
      await jump(work.seconds);
    } else {
      await measure("before-exit");
      for (let tries=0; tries<24 && await frame.locator("footer .skip:visible").count(); tries++){
        await frame.locator("footer .skip:visible").click();
      }
      await frame.locator("footer .continue:visible").last().click();
    }
    await page.locator('body[data-finished="'+id+'"]').waitFor({state:"attached"});
  } catch(e) {
    await snap("error").catch(()=>{});
    errors.push(id+" "+key+" "+e.message.slice(0,600));
  } finally {
    await context.close();
    if(trace){
      const path=".look/"+id+"/"+key+"-ink.json";
      await writeFile(path,JSON.stringify(phases));
      const steps=phases.filter(s=>s.review).map(s=>s.step??s.phase);
      if(steps.length)console.log(path+" · Gegenlesen · "+[...new Set(steps)].join(", "));
    }
  }
}
try {
  for(const id of ids){
    await mkdir(".look/"+id,{recursive:true});
    for(let i=0;i<cases.length;i+=4) await Promise.all(cases.slice(i,i+4).map(settings=>tour(id,settings)));
    if(errors.length) throw new Error([...new Set(errors)].join("\n").slice(0,3700));
    if(cover) await bundle(id);
    const bytes=await readFile("works/"+id+"/preview.jpg");
    assert.ok(bytes.length>2000);
    console.log(id+" · 8 Ansichten im Ascent-Fenster · "+bytes.length+" Byte Vorschau");
  }
} finally {
  await browser.close();
  server.close();
}
if(process.argv.some(s=>s.startsWith("--topic="))) await import("./playlist-tour.js");
