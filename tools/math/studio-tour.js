import { chromium } from "playwright";
import { atelier } from "./atelier.js";
import { tourComponents } from "./component-tour.js";
import assert from "node:assert/strict";
const path=await atelier();
const root = new URL("studio.html",path).href;
const out = ".look/math";
const errors=[];
const browser=await chromium.launch();
try {
  const gallery=await browser.newPage({viewport:{width:1366,height:840}});
  gallery.on("pageerror", e=>errors.push(e.message));
  await gallery.goto(new URL("gallery.html",path).href);
  await gallery.evaluate(()=>document.fonts.ready);
  assert.equal(await gallery.locator("canvas").count(),6);
  assert.ok(await gallery.locator('a[href="components.html"]').isVisible());
  await gallery.waitForTimeout(200);
  await gallery.screenshot({path:out+"/gallery.png",fullPage:true});
  await gallery.locator("button").click();
  await gallery.waitForTimeout(550);
  await gallery.locator("button").click();
  await gallery.close();
  for (const [width,height] of [[1280,800],[390,844],[844,390],[320,640],[680,540]]) {
    for(const reduced of [false,true]){
      const context=await browser.newContext({viewport:{width,height},hasTouch:width<900,
        reducedMotion:reduced?"reduce":"no-preference",locale:reduced?"en":"de"});
      const p=await context.newPage();
      p.on("pageerror", e=>errors.push(e.message));
      await p.goto(root);
      const get=sel=>p.locator(sel);
      const screen=async(label)=>p.screenshot({path:out+"/"+width+(reduced?"-calm":"")+"-"+label+".png"});
      const values=async()=> (await get(".counts").innerText()).replace(/\s/g,"");
      await get(".bowl").first().waitFor({timeout:4000});
      await p.evaluate(()=>document.fonts.ready);
      await p.waitForTimeout(260);
      await screen("tray");
      assert.deepEqual(errors,[]);
      assert.equal(await values(),"4+5+6=15");
      await get(".bowl").first().focus();
      for (const key of ["Enter","ArrowRight","Enter"]) await p.keyboard.press(key);
      assert.equal(await values(),"3+6+6=15");
      await p.keyboard.press("Control+z");
      assert.equal(await values(),"4+5+6=15");
      await p.keyboard.press("Control+Shift+z");
      assert.equal(await values(),"3+6+6=15");
      await get(".bowl").last().click();
      await get("[title='Einen mehr']").click();
      await get(".bowl").first().click();
      assert.equal(await values(),"5+6+4=15");
      await get("[title='Ausgangslage']").click();
      assert.equal(await values(),"4+5+6=15");
      const a=await get(".bowl").last().boundingBox(), b=await get(".bowl").first().boundingBox();
      await p.mouse.move(a.x+a.width/2,a.y+a.height/2);
      await p.mouse.down();
      await p.mouse.move(b.x+b.width/2,b.y+b.height/2,{steps:8});
      await p.mouse.up();
      assert.equal(await values(),"5+5+5=15");
      if(width<900){
        await get(".bowl").first().tap();
        await get(".bowl").last().tap();
        assert.equal(await values(),"4+5+6=15");
      }
      const msg=await p.evaluate(()=>[document.body.scrollHeight,document.body.scrollWidth]);
      if(!reduced) console.log(width,height,msg);
      assert.ok(msg[1]<=width);
      if(width!==844&&width!==680)await tourComponents(p,path,width+(reduced?"-calm":""));
      await context.close();
    }
  }
  assert.deepEqual(errors,[]);
} finally { await browser.close(); }
