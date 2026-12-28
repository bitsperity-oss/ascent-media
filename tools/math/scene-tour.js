import assert from "node:assert/strict";
import { mkdir } from "node:fs/promises";
import { chromium } from "playwright";
import { probes } from "./primer/index.js";
import { books } from "./uebungen/plan.js";
import { sceneIndex } from "./scene-index.js";

const root=new URL("../../.look/math/",import.meta.url);
const file=hash=>new URL("scenes.html#"+hash,root).href;
const sizes=[[390,844],[1280,800],[320,640],[844,390],[884,836]];
const widths=process.argv.slice(2).map(Number);
if(widths.some(x=>!sizes.some(([w])=>w===x)))throw Error("Prüfbreite wählen (320, 390, 844, 884, 1280)");
await mkdir(new URL("szenen/",root),{recursive:true});
const browser=await chromium.launch();
const url="m07f08/1/erfolg/3.6~m07f08/2/erfolg/6.8";
async function test(width,height,quiet){
  const key=width+(quiet?"-calm":"-run"),errors=[];
  const page=await browser.newPage({viewport:{width,height},hasTouch:width<900,
    deviceScaleFactor:width<800?2:1,locale:quiet?"en":"de",reducedMotion:quiet?"reduce":"no-preference"});
  page.setDefaultTimeout(11000);
  page.on("pageerror",error=>errors.push(String(error)));
  page.on("requestfailed",request=>errors.push(request.url()));
  page.on("request",request=>{if(!request.url().startsWith("file:")&&!request.url().startsWith("data:"))errors.push(request.url());});
  const get=selector=>page.locator(selector);
  const wait=async(n=3)=>page.evaluate(async n=>{
    await document.fonts.ready;
    while(n-->0)await new Promise(r=>requestAnimationFrame(r));
  },n);
  const snap=label=>page.screenshot({path:new URL("szenen/"+key+"-"+label+".png",root).pathname});
  const pause=()=>get('#play[aria-label="Anhalten"]').click();
  const fits=async()=>{
    const overflow=await page.evaluate(()=>[document.body,...document.querySelectorAll(
      ".board article,.filter,.travel,.bar,#results button,.cutlist button,.settings,.rail,.copy"
    )].filter(e=>e.clientWidth>0&&e.scrollWidth>e.clientWidth+1).slice(0,5).map(e=>[e.id,e.className,e.textContent.slice(0,25)]));
    assert.deepEqual(overflow,[],key);
  };
  const filter=async(query)=>{
    await get("#library").evaluate(e=>e.open=true);
    await get("#find").fill(query);
    await wait();
  };
  const jump=async t=>{
    await get("#seek").evaluate((seek,t)=>{seek.value=t;seek.dispatchEvent(new Event("input",{bubbles:true}));},String(t));
    await wait();
  };
  const ink=selector=>get(selector).evaluate(node=>{
    const canvas=document.createElement("canvas");
    canvas.width=95;canvas.height=50;
    const c=canvas.getContext("2d");
    c.drawImage(node,0,0,95,50);
    return Array.from(c.getImageData(0,0,95,50).data);
  });
  const parked=async expected=>assert.deepEqual(await ink("#pinned canvas"),expected);
  try{
    await page.goto(file(url));await wait(5);
    const items=await get("#data").evaluate(node=>JSON.parse(node.textContent));
    const {parse}=sceneIndex(items);
    const state=()=>parse(new URL(page.url()).hash);
    assert.ok(items.length>500);
    assert.equal(await get("#results button").count(),items.length);
    assert.equal(await get("#calm").isChecked(),quiet);
    assert.equal(await get("#subtitle").textContent(),"Gilt es immer?");
    assert.equal(await get("#pinned .head p").textContent(),"Die Mitte kehrt zurück");
    assert.equal(await get("#seek").isVisible(),!quiet);
    await fits();await snap("vergleich");
    const reference=await ink("#pinned canvas");
    assert.ok(new Set(reference).size>40);
    await get('[data-phase="hilfe"]').click();await wait();
    assert.equal(await get("#seek").isVisible(),false);
    assert.equal(state()[0].t,0);
    assert.doesNotMatch(await get("#caption").textContent(),/übrig|bleiben/);
    await get('[data-phase="erfolg"]').click();await wait();
    if(quiet)await get("#calm").uncheck();
    await jump(1.25);
    assert.equal(state()[0].t,1.25);
    await get("#active .still-open").click();
    await get(".detail").waitFor();await wait();
    assert.equal(await get(".detail-copy p").innerText(),await get("#caption").innerText());
    await page.keyboard.press("Escape");await get(".detail").waitFor({state:"detached"});
    await parked(reference);
    await filter("KeinpassendesWerk4711");
    assert.equal(await get("#results button").count(),0);
    await filter("7F Stein weniger");
    assert.equal(await get("#results button").count(),1);
    await get('[data-id="m07f02"]').click();await wait();
    assert.equal(state()[0].t,8);
    assert.match(await get("#caption").textContent(),/Stein weniger/);
    assert.ok(await get("#matches").isVisible());
    assert.match(await get("#subject").textContent(),/Science → Mathematics/);
    await get("#rate").selectOption("0.5");
    await get("#play").click();
    await page.waitForFunction(()=>Number(document.querySelector("#canvas").dataset.time)>8.06);
    await pause();
    const halted=state()[0].t;
    await wait(5);
    assert.equal(state()[0].t,halted);
    await get("#stamp").click();
    await get("#time").fill("0:65");await page.keyboard.press("Enter");
    assert.ok(await get("#warning").textContent());assert.equal(state()[0].t,halted);
    await get("#time").fill("0:07,9");await page.keyboard.press("Enter");
    assert.equal(state()[0].t,7.9);
    await get("#stamp").click();
    await get("#later").click();assert.equal(state()[0].t,8);
    await get("#earlier").click();assert.equal(state()[0].t,7.9);
    await fits();await snap("zeit");
    await page.keyboard.press("Escape");assert.ok(await get("#jump").isHidden());
    await jump(32.4);await parked(reference);
    await get("#permalink").click();
    assert.ok((await get("#url").inputValue()).endsWith(new URL(page.url()).hash));
    const location=page.url();
    await page.reload();await wait(6);
    assert.equal(page.url(),location);
    assert.equal(await get("#calm").isChecked(),false);
    await parked(reference);
    await get("#pinned .bar button").nth(1).click();await wait();
    assert.equal(state()[0].id,"m07f08");
    assert.equal(state()[0].step,2);
    assert.equal(await get("#calm").isChecked(),quiet);
    assert.equal(state()[1].t,32.4);
    await get("#pinned .bar button").last().click();
    assert.equal(await get("#pinned").count(),0);
    await filter("13L Tropfen");
    await get('[data-id="m13l01"]').click();await wait(5);
    assert.ok(await get('#direct a[href="components.html#scenes/roof-journey.js"]').count()>0);
    await get("#title").scrollIntoViewIfNeeded();
    await fits();await snap("tropfen");
    await filter("step-sums");
    await get("#format").selectOption("clip");
    await get("#grade").selectOption("7");
    await get("#color").selectOption("clay");
    assert.equal(await get("#results button").count(),1);
    await get('[data-id="m07f08"]').click();await wait();
    assert.equal(state()[0].phase,"erfolg");assert.equal(state()[0].t,3.6);
    await get("#cuts [data-step='3']").click();await wait();
    assert.equal(await get("#clock").isVisible(),false);
    assert.ok(await get("#caption").isVisible());await fits();
    await get("#library").evaluate(e=>e.open=true);
    await get("#clear").click();
    // Each optional practice sheet belongs in the scene book too.
    // These are the same codes used in the pocket edition and in the SDK.
    for(const [code,make] of Object.entries(books)){
      const id="m0"+code.toLowerCase(),sheet=items.find(item=>item.id===id);
      assert.ok(sheet,id);
      const titles=make().flatMap(s=>s.steps.map(step=>s.name+" · "+step.title));
      assert.deepEqual(sheet.entries.map(e=>e.title),titles);
      for(const [i,e] of sheet.entries.entries()){
        assert.equal(e.step,i+1);
        assert.equal(e.hintOpens,false);
        assert.ok(e.duration>0);
      }
    }
    await filter("6D Markt Naht");
    await get('[data-id="m06d12"]').click();await wait();
    await get('#cuts [data-step="15"]').click();await wait();
    assert.equal(await get("#subtitle").textContent(),"Auf dem Markt · Die lange Naht");
    await get('[data-phase="hilfe"]').click();await wait();
    assert.equal(await get("#seek").isVisible(),false);
    await get('[data-phase="erfolg"]').click();await wait();
    assert.equal(state()[0].step,15);
    assert.ok(state()[0].t>0);
    await fits();
    await get("#library").evaluate(e=>e.open=true);
    await get("#clear").click();
    await get("#format").selectOption("primer");
    assert.equal(await get("#results button").count(),Object.keys(probes).length);
    await filter("7F 7C Abstand");
    assert.equal(await get("#results button").count(),1);
    await get('[data-id="vor-7F-7C"]').click();await wait();
    assert.equal(state()[0].id,"vor-7F-7C");
    const startImage=await ink("#canvas");
    assert.ok(await get('#direct a[href="components.html#scenes/equal-gaps.js"]').isVisible());
    assert.equal(await get('#direct a[href="components.html#scenes/open-rain.js"]').count(),0);
    assert.ok(await get('#direct a[href="../../tools/math/primer/07.js"]').isVisible());
    await get('[data-phase="hilfe"]').click();await wait();
    assert.match(await get("#note").textContent(),/fünf|zwei hinzu/);
    assert.equal(await get("#seek").isVisible(),false);
    assert.deepEqual(await ink("#canvas"),startImage);
    await get('[data-phase="erfolg"]').click();await wait();
    assert.match(await get("#note").textContent(),/beliebige ganze Zahl/);
    assert.equal(await get("#seek").isVisible(),!quiet);
    assert.equal(state()[0].t,items.find(item=>item.id==="vor-7F-7C").entries[0].duration);
    assert.notDeepEqual(await ink("#canvas"),startImage);
    await get("#compare").click();
    await filter("7L 7J Regen");
    await get('[data-id="vor-7L-7J"]').click();
    await get('[data-phase="erfolg"]').click();await wait();
    assert.equal(state()[1].id,"vor-7F-7C");
    assert.equal(state()[1].phase,"erfolg");
    assert.ok(await get('#direct a[href="components.html#scenes/open-rain.js"]').isVisible());
    await get("#title").scrollIntoViewIfNeeded();
    await fits();await snap("einstiege");
    const bookmarks=page.url();
    await page.reload();await wait(5);
    assert.equal(page.url(),bookmarks);
    assert.equal(state()[0].phase,"erfolg");
    await page.goto(new URL("components.html#scenes/open-rain.js",root).href);
    assert.ok(await get('[data-primer="vor-7L-7J"] a[href="scenes.html#vor-7L-7J"]').isVisible());
    await page.goto(new URL("components.html#scenes/step-sums.js",root).href);
    assert.ok(await get('article[data-work="m07f08"] a[href="scenes.html#m07f08"]').isVisible());
    assert.deepEqual(errors,[]);
    console.log(key);
  }finally{await page.close();}
}
try{
  for(const [w,h] of sizes){
    if(widths.length&&!widths.includes(w))continue;
    for(const quiet of [false,true])await test(w,h,quiet);
  }
}finally{await browser.close();}
