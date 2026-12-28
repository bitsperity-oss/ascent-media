// Check the additional controls in the real Ascent player. The baseline
// itself comes from canvas text, so a hidden answer would be detected.
import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";
import assert from "node:assert/strict";
import { player } from "./server.js";
import { installInk } from "./ink.js";
import { attempt,proceed } from "./worksheet.js";

const {address,server}=await player();
const browser=await chromium.launch();
const root=".look/math/illustrations/";
await mkdir(root,{recursive:true});
async function check(width,height,lang,calm){
  const key=[width,lang,calm?"calm":"run"].join("-");
  const page=await browser.newPage({viewport:{width,height},locale:lang,hasTouch:width<600,
    deviceScaleFactor:width<600?2:1,reducedMotion:calm?"reduce":"no-preference"});
  const errors=[];
  page.setDefaultTimeout(10000);
  page.on("pageerror",error=>errors.push(String(error)));
  page.on("request",r=>{if(/^https?:/.test(r.url())&&!r.url().startsWith(address))errors.push(r.url());});
  await page.addInitScript(installInk);
  let frame;
  const get=selector=>frame.locator(selector);
  const wait=async(n=3)=>frame.evaluate(async n=>{
    await document.fonts.ready;
    while(n-->0)await new Promise(r=>requestAnimationFrame(r));
  },n);
  const head=async()=>get('.path [aria-current="true"]').getAttribute("data-done");
  const ink=async(selector=".drawing-ink")=>get(selector).evaluate(node=>
    globalThis[Symbol.for("ascent.look")].sample(node).ink.filter(s=>s.alpha>.97).map(s=>s.text));
  const snap=label=>page.screenshot({path:root+key+"-"+label+".png"});
  async function open(id,example=""){
    await page.goto(address+"?single&language="+lang+"&case="+example+"#"+id);
    frame=await (await page.waitForSelector("iframe")).contentFrame();
    await get(".drawing-ink").waitFor();
    await wait();
  }
  async function fits(){
    const problems=await frame.evaluate(()=>[...document.querySelectorAll(
      ".drawing-tools,.drawing-tools button,.detail,.detail-tools,.detail-copy,.detail button"
    )].filter(e=>e.clientWidth&&e.scrollWidth>e.clientWidth+1).map(e=>e.className));
    assert.deepEqual(problems,[]);
    assert.ok(await frame.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
  }
  async function inspect(label,point=false){
    await wait();
    const before=await head(),labels=await ink();
    if(point){
      const canvas=get(".drawing-ink");
      const {width:w,height:h}=await canvas.boundingBox();
      await canvas.click({position:{x:w*.23,y:h*.73}});
    }else{
      await get(".still-open").focus();
      await page.keyboard.press("Enter");
    }
    await get("dialog[open]").waitFor();
    await wait(6);
    await fits();
    assert.deepEqual(await ink(".detail-port canvas"),labels);
    const focus={linien:"Ein Wurf · sechs Möglichkeiten",rest:"−10 = 4 · (−3) + 2",mitte:"5 · (n − 2) + 10 = 5n"}[label];
    if(focus&&height>=640){
      const metric=await get(".detail-port").evaluate((port,focus)=>{
        const canvas=port.querySelector("canvas");
        const r=canvas.getBoundingClientRect(),v=port.getBoundingClientRect();
        const sample=globalThis[Symbol.for("ascent.look")].sample(canvas);
        const rows=sample.ink.filter(x=>x.text===focus||x.text==="Rest 2");
        if(!rows.some(x=>x.text===focus))return null;
        const x=u=>r.left-v.left+u*sample.ratio,y=u=>r.top-v.top+u*r.height/canvas.height;
        return {size:Math.min(...rows.map(row=>row.px*sample.ratio)),
          gap:Math.min(...rows.flatMap(row=>[x(row.l),y(row.t),port.clientWidth-x(row.r),port.clientHeight-y(row.b)]))};
      },focus);
      assert.ok(metric&&metric.gap>=-1&&metric.size>=15.9,key+" "+focus+" "+JSON.stringify(metric));
    }
    await snap(label);
    await page.keyboard.press("ArrowRight");
    await page.keyboard.press("+");
    await wait(3);
    assert.deepEqual(await ink(".detail-port canvas"),labels);
    await page.keyboard.press("Escape");
    await get(".detail").waitFor({state:"detached"});
    assert.equal(await head(),before);
    assert.deepEqual(await ink(),labels);
  }
  try{
    // A real student number changes the drawing, but cannot reveal
    // "Rest 2" before submission or turn the zoom into an aided attempt.
    await open("m07f08");
    const start=get('[name$="-k"]');
    const endClip=async()=>{
      const seek=get(".drawing-playback input");
      assert.equal(await seek.isVisible(),!calm);
      if(!calm)await seek.press("End");
      await wait();
    };
    for(const k of [-999,-1,0,998,999]){
      await start.fill(String(k));await wait();
      const digits=n=>String(n).replace("-","−");
      const labels=await ink();
      assert.equal(labels.filter(t=>t==="+1").length,6);
      assert.equal(labels.filter(t=>t===digits(k)).length,4);
      assert.deepEqual(labels.filter(t=>t.startsWith("= ")),[0,1,2,3].map(d=>"= "+digits(k+d)));
    }
    await start.fill("−4");await wait();
    assert.ok((await ink()).some(s=>s==="−4"||s==="-4"));
    assert.ok(!(await ink()).includes("Rest 2"));
    await inspect("stapel",true);
    assert.equal(await start.inputValue(),"−4");
    await attempt(frame,{sum:"−10",rest:"2",judge:"false"});
    await get(".result:visible").waitFor();
    assert.equal(await head(),"solo");
    await wait();
    await endClip();
    assert.ok((await ink()).includes("Rest 2"));
    assert.ok((await ink()).includes("−10 = 4 · (−3) + 2"));
    assert.equal((await ink()).filter(v=>v==="= −3").length,4);
    await get(".drawing-ink").scrollIntoViewIfNeeded();
    await snap("gruppen");
    await inspect("rest");
    await proceed(frame);
    await wait();
    assert.equal(await get(".still-open").count(),1);
    assert.equal((await ink()).filter(v=>v==="+1").length,10);
    for(const id of ["center","five","pair","finish"])await get('[data-card="'+id+'"]').click();
    await attempt(frame,{});
    await get(".result:visible").waitFor();
    assert.equal(await head(),"solo");
    await wait();await endClip();
    assert.equal((await ink()).filter(s=>s==="= n").length,5);
    assert.ok((await ink()).includes("5 · (n − 2) + 10 = 5n"));
    assert.ok(!(await ink()).some(s=>s.includes("Rest")));
    await inspect("mitte");
    // Hint, a wrong sum, editing a solved step and the reduced setting
    // must not play the reserved explanation or reveal the remainder.
    await open("m07f08","hint");
    await frame.getByRole("button",{name:"Hinweis",exact:true}).click();
    const hidden=async()=>{
      await wait();
      assert.ok(!(await ink()).includes("Rest 2"));
      assert.equal(await get(".drawing-playback input").isVisible(),false);
      assert.doesNotMatch(await get(".drawing-ink").getAttribute("aria-label"),/bleiben/);
    };
    await hidden();
    await attempt(frame,{k:999,sum:4000,rest:2,judge:"false"});
    await hidden();
    await attempt(frame,{sum:4002});
    await get(".result:visible").waitFor();
    await wait();await endClip();
    assert.equal(await head(),"assisted");
    assert.ok((await ink()).includes("4002 = 4 · 1000 + 2"));
    await get('[name$="-k"]').fill("1");
    await hidden();
    // Compare the same clip after an independent solution and after a hint.
    for(const assisted of [true,false]){
      await open("m07k05",String(assisted));
      const seek=get(".drawing-playback input"),canvas=get(".drawing-ink");
      assert.equal(await seek.isVisible(),false);
      assert.match(await canvas.getAttribute("aria-label"),/Sechs unabhängige/);
      assert.ok((await ink()).includes("Nächster Wurf"));
      await inspect("vorher");
      if(assisted)await frame.getByRole("button",{name:"Hinweis",exact:true}).click();
      else await attempt(frame,{p:"1/2",why:"independent"});
      await wait(4);await fits();
      assert.equal(await seek.isVisible(),!calm);
      assert.match(await canvas.getAttribute("aria-label"),/wieder gleich wahrscheinlich/);
      await canvas.scrollIntoViewIfNeeded();
      if(!calm){
        await seek.evaluate(el=>{el.value="1.42";el.dispatchEvent(new Event("input",{bubbles:true}));});
        await wait();
        assert.equal(await seek.inputValue(),"1.42");
        await snap("zeit");
        await inspect("linien");
        assert.equal(await seek.inputValue(),"1.42");
        await seek.press("ArrowRight");await wait();
        assert.equal(await seek.inputValue(),"1.43");
        await seek.press("End");await wait();
        assert.equal(await seek.inputValue(),"3.2");
      }
      assert.equal((await ink()).includes("3 von 6 sind ungerade"),!assisted);
      await inspect(assisted?"hinweis":"ergebnis",assisted);
      if(!calm){
        await frame.getByRole("button",{name:"Noch einmal ansehen"}).click();
        await wait();
        assert.ok(Number(await seek.inputValue())<3.2);
        await get(".still-open").click();
        await get(".detail").waitFor();
        await wait(3);
        const t=await seek.inputValue();
        await get(".detail-leave").click();
        await wait(4);
        assert.equal(await seek.inputValue(),t);
      }
      if(assisted)await attempt(frame,{p:"3/6",why:"independent"});
      await get(".result:visible").waitFor();
      assert.equal(await head(),assisted?"assisted":"solo");
    }
    assert.deepEqual(errors,[]);
    console.log(key);
  }finally{await page.close();}
}
try{
  const sizes=[[390,844],[1280,800],[320,640],[568,272]];
  const widths=process.argv.slice(2).map(Number);
  if(widths.some(v=>!sizes.some(([w])=>w===v)))throw Error("Prüfbreite wählen (320, 390, 568, 1280)");
  for(const [w,h] of sizes){
    if(widths.length&&!widths.includes(w))continue;
    for(const lang of w===320||w===568?["de"]:["de","en"])
      for(const quiet of [false,true])await check(w,h,lang,quiet);
  }
}finally{await browser.close();server.close();}
