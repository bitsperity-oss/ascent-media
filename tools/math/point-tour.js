// Exercise the placement tool inside the real player. Ensure its draft
// has no effect on a grade, a handwritten fraction or a later step.
import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";
import assert from "node:assert/strict";
import { player } from "./server.js";
import { installInk } from "./ink.js";
import { attempt,proceed } from "./worksheet.js";

const {address,server}=await player();
const browser=await chromium.launch();
const root=".look/math/points/";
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
  const snap=label=>page.screenshot({path:root+key+"-"+label+".png"});
  const field=id=>get('.workpad:visible input[name$="-'+id+'"]');
  const press=label=>frame.getByRole("button",{name:label,exact:true}).click();
  const close=()=>get("dialog").waitFor({state:"detached"});
  const output=()=>get(".pin-read output").innerText();
  const scroll=get=>get.evaluate(node=>[node.scrollLeft,node.scrollTop]);
  const drag=async()=>{
    const r=await get(".pin-view").boundingBox();
    const a={x:r.x+r.width*.65,y:r.y+r.height*.5};
    const b={x:a.x-68,y:a.y};
    if(width<600){
      const session=await page.context().newCDPSession(page);
      const touch=(type,p)=>session.send("Input.dispatchTouchEvent",{type,touchPoints:p?[p]:[]});
      await touch("touchStart",a);
      await touch("touchMove",{x:a.x-27,y:a.y});
      await touch("touchMove",b);await wait();
      await touch("touchEnd");await session.detach();
    }else{
      await page.mouse.move(a.x,a.y);
      await page.mouse.down();
      await page.mouse.move(b.x,b.y,{steps:5});
      await page.mouse.up();
    }
    await wait(6);
  };
  async function open(id){
    await page.goto(address+"?single&language="+lang+"#"+id);
    frame=await (await page.waitForSelector("iframe")).contentFrame();
    await get(".coord-plane").waitFor();
    await wait();
  }
  async function fits(){
    const errors=await frame.evaluate(()=>[...document.querySelectorAll(
      ".coord-index,.pin-read,.pin-actions,.pin-controls,.pin-apply,.detail,.detail-tools"
    )].filter(e=>e.clientWidth&&e.scrollWidth>e.clientWidth+1).map(e=>e.className));
    assert.deepEqual(errors,[]);
    assert.ok(await frame.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
    const b=await get(".pin-view").boundingBox();
    assert.ok(b.height>125&&b.width>175,key+" "+JSON.stringify(b));
  }
  async function lens(name){
    await press(name);
    await press(name+" mit Lupe setzen");
    await get(".pin-view").waitFor();
    await wait(6);await fits();
    assert.equal(await get(".pin-apply").isDisabled(),true);
  }
  async function tap(x,y){
    const c=await get(".pin-view canvas").boundingBox();
    const b=await get(".pin-view").boundingBox();
    const scale=Math.min(c.width/760,c.height/400);
    const px=c.x+c.width/2+(x-380)*scale,py=c.y+c.height/2+(y-200)*scale;
    assert.ok(px>=b.x&&px<b.x+b.width&&py>=b.y&&py<b.y+b.height,key+" "+JSON.stringify({px,py,b}));
    if(width<600)await page.touchscreen.tap(px,py);
    else await page.mouse.click(px,py);
    await wait();
  }
  try{
    await open("m10f03");
    await attempt(frame,{s:"1/3|21/4",d:"16|16"});
    assert.equal(await head(),"solo");
    await lens("S");
    assert.equal(await output(),"S · 1/3|21/4");
    await snap("echt");
    await page.keyboard.press("ArrowRight");
    assert.equal(await output(),"S (1 | 5)");
    await snap("bruch");
    await page.keyboard.press("Escape");await close();
    assert.equal(await field("s").inputValue(),"1/3|21/4");
    assert.equal(await head(),"solo");

    await lens("D");
    await page.keyboard.press("ArrowDown");await page.keyboard.press("ArrowUp");
    await press("Setzen");await close();
    assert.equal(await field("d").inputValue(),"16|16");
    assert.equal(await head(),"solo");
    await proceed(frame);
    await field("A").fill("4|8");await field("B").fill("8|11");
    await field("C").fill("11|13");
    await lens("C");
    const port=get(".pin-view");
    const start=await scroll(port);
    await drag();
    assert.ok((await scroll(port))[0]>start[0],key+" Raster nicht verschoben");
    assert.equal(await output(),"C · 11|13");
    assert.equal(await get(".pin-apply").isDisabled(),true);
    await get(".detail-leave").click();await close();
    assert.equal(await field("C").inputValue(),"11|13");

    await lens("C");
    await tap(62+19*10,50+19*3.25);
    assert.equal(await output(),"C (10 | 12,75)");
    await port.focus();
    for(let i=0;i<4;i++)await page.keyboard.press("ArrowRight");
    await page.keyboard.press("ArrowUp");
    await press("Nach oben");await wait();
    assert.equal(await output(),"C (11 | 13,25)");
    assert.equal(await field("C").inputValue(),"11|13");
    assert.equal(await head(),null);
    await snap("viertel");
    await press("Setzen");await close();
    assert.equal(await field("C").inputValue(),"11 | 13,25");
    await attempt(frame,{});
    assert.equal(await head(),"solo");
    await lens("C");
    await page.keyboard.press("ArrowRight");
    await page.keyboard.press("Enter");await close();
    assert.equal(await field("C").inputValue(),"11,25 | 13,25");
    assert.equal(await head(),null);

    await open("m08h08");await lens("B′");
    await page.keyboard.press("ArrowLeft");
    await page.keyboard.press("Shift+ArrowRight");
    await wait();
    assert.equal(await output(),"B′ (5 | 3)");
    await snap("bildpunkt");
    await page.keyboard.press("Escape");await close();
    assert.equal(await field("h").inputValue(),"");
    await get(".coord-index").scrollIntoViewIfNeeded();
    await snap("wahl");
    assert.deepEqual(errors,[]);
    console.log(key);
  }catch(error){await snap("fehler");throw error;}
  finally{await page.close();}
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
