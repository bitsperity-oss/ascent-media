// Check the evidence labels in the actual player. Each attempt starts with
// a new work, including the transitions between open and structured proofs.
import { chromium } from "playwright";
import { player } from "./server.js";
import { attempt,proceed } from "./worksheet.js";
import assert from "node:assert/strict";

const {address,server}=await player();
const browser=await chromium.launch();
const problems=[];
async function tour(width,height,lang,calm){
  const key=[width,lang,calm?"calm":"run"].join("-");
  const page=await browser.newPage({viewport:{width,height},locale:lang,hasTouch:width<600,
    reducedMotion:calm?"reduce":"no-preference"});
  page.setDefaultTimeout(10000);
  page.on("pageerror",err=>problems.push(key+" "+String(err)));
  async function open(id,example){
    await page.goto(address+"?single&language="+lang+"&case="+example+"#"+id);
    const frame=await (await page.waitForSelector("iframe")).contentFrame();
    await frame.locator(".workpad:visible").waitFor();
    return frame;
  }
  async function state(frame,expected,label){
    const status=await frame.locator(".workpad:visible .result strong").innerText();
    const flag=await frame.locator('.path [aria-current="true"]').getAttribute("data-done");
    if(flag!==expected||status!=={solo:"Selbstständig gezeigt",assisted:"Mit Hilfe gezeigt",self:"Selbst geprüft"}[expected])
      problems.push([key,label,expected,status,flag].join(" · "));
  }
  try{
    for(const [caseId,initial,expected] of [
      ["blank",{full:"600"},"assisted"],
      ["syntax",{fifth:"2+",full:"600"},"assisted"],
      ["empty",{},"solo"],
      ["format",{fifth:"2+"},"solo"]]){
      const f=await open("m07b07",caseId);
      await attempt(f,initial);
      const panel=f.locator(".workpad:visible");
      assert.ok(await panel.locator('[aria-invalid="true"]').count()>0);
      assert.equal(await panel.locator("[data-check=retry]").count(),expected==="assisted"?1:0);
      await attempt(f,{fifth:"450/3",full:"750"});
      await state(f,expected,caseId);
      if(caseId==="empty"){
        await panel.locator('[name$="-full"]').fill("150*5");
        assert.ok(await panel.locator(".result").isHidden());
        assert.equal(await f.locator(".path [data-done]").count(),0);
        await attempt(f,{});
        await state(f,"assisted","edit after solution");
      }
    }

    // Enter in an unchanged input can submit a form even when its
    // submit control is hidden. Keep the current review and its checks.
    const g=await open("m07b07","review");
    await attempt(g,{fifth:"75",full:"375"});
    await attempt(g,{});
    await g.getByText("Lösung vergleichen",{exact:true}).click();
    const solution=g.locator(".workpad:visible .result"),checks=solution.locator("input");
    for(const box of await checks.all())await box.check();
    const last=g.locator('.workpad:visible [name$="-full"]');
    await last.press("Enter");
    assert.equal(await solution.locator("strong").innerText({timeout:1500}),"Zum Vergleichen");
    await solution.getByText("Selbstprüfung abschließen").click({timeout:1500});
    await state(g,"self","after comparison");
    await last.press("Enter");
    await state(g,"self","unchanged after comparison");

    const f=await open("m07h08","proof");
    await f.getByText("Eigenen Beweis schreiben").click();
    await f.locator(".proof textarea").fill("AC teilt das Viereck in zwei Dreiecke mit zusammen 360°. Die Winkel bei A und C setzen sich wieder zusammen.");
    await attempt(f,{});
    const accept=f.getByText("Selbstprüfung abschließen");
    assert.ok(await accept.isDisabled());
    const boxes=f.locator(".result input");
    for(const box of await boxes.all())await box.check();
    await accept.click();
    await state(f,"self","free writing");
    await f.getByText("Mit Karten arbeiten").click();
    for(const id of ["cut","sum","split","finish"])await f.locator('[data-card="'+id+'"]').click();
    await attempt(f,{});
    await state(f,"assisted","cards after reading the proof");
    await proceed(f);
    await attempt(f,{d:5,tri:6,sum:1080});
    await state(f,"solo","different problem");
    console.log(key,"· Hinweise und eigene Leistung");
  }finally{await page.close();}
}
try{
  const variants=[[390,844],[1280,800]];
  for(const [w,h] of variants)for(const lang of ["de","en"])for(const calm of [true,false]){
    await tour(w,h,lang,calm);
    assert.deepEqual(problems,[]);
  }
}finally{await browser.close();server.close();}
