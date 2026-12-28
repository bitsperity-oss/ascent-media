import {attempt,proceed} from "../../tools/math/worksheet.js";

export default async function(ctx){
  const {frame,assert,snap,page,bounds}=ctx;
  const note=frame.locator(".workpad:visible .result");
  const live=frame.locator(".pin-note");
  const pin=id=>frame.locator(".spot-map button").and(frame.getByRole("button",{name:new RegExp("^"+id+" ·")}));
  async function pick(...keys){
    for(const id of keys){
      if(ctx.size==="phone")await pin(id).tap();
      else await pin(id).press("Space");
    }
  }
  async function check(values,pattern){
    await attempt(frame,values);
    await note.waitFor();
    assert.match(await note.innerText(),pattern);
    await bounds();
  }
  async function see(name,next=true){
    const graphic=note.locator("canvas");
    await graphic.waitFor();
    const calm=await frame.evaluate(()=>matchMedia("(prefers-reduced-motion: reduce)").matches);
    const clip=note.getByRole("slider",{name:"Zeit der Erklärung"});
    if(calm)await clip.waitFor({state:"hidden"});
    else{
      await clip.waitFor();
      await clip.evaluate(range=>{
        range.value=range.max;range.dispatchEvent(new Event("input",{bubbles:true}));
      });
    }
    await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
    assert.ok(await graphic.evaluate(c=>c.getBoundingClientRect().top>=-1&&c.getBoundingClientRect().bottom<=innerHeight+1),"Erklärung außerhalb des Bildes · "+name);
    await bounds();await snap(name);
    if(next)await proceed(frame);
  }
  await pick("M");
  await check({},/abseits/);
  await pick("X");assert.match(await live.innerText(),/8,5/);
  await check({},/kürzer/);
  await pick("X","U","V");
  await check({},/gezeigt/);
  await see("schnur",false);
  await pick("M");
  await note.waitFor({state:"hidden"});
  await pick("M");
  await check({},/gezeigt/);
  await proceed(frame);
  const r=frame.getByRole("slider",{name:"Zirkelöffnung in Zentimetern"});
  await check({touch:1},/reichen/);
  await r.press("ArrowRight");
  await check({touch:1},/berühren/);
  await snap("beruehren");
  await r.press("End");
  await check({touch:1},/weniger/);
  await r.press("ArrowLeft");
  await check({touch:1},/gezeigt/);
  await see("zirkel");
  await pick("A","P");
  await check({part:4,corner:90},/Baum/);
  await pick("Q");await check({part:4,corner:90},/gezeigt/);
  await see("falte");
  await attempt(frame,{rope:"x",shorter:"both"});
  assert.equal(await frame.locator(".workpad:visible [data-check=retry]").count(),2);
  await check({rope:"a",shorter:"a"},/gezeigt/);
  await see("umweg");
  await pick("C","D");
  await check({half:35},/demselben/);
  await pick("E");await check({half:35},/unterschiedlich/);
  await pick("C");await check({half:35},/gezeigt/);
  await see("innen",false);
  await pick("D","F");await check({half:35},/gezeigt/);
  await see("aussen",false);
  const back=frame.getByRole("button",{name:"Zurück",exact:true});
  await back.click();
  await back.click();
  await pin("Q").waitFor();
  assert.equal(await pin("Q").getAttribute("aria-pressed"),"true");
  assert.equal(await frame.locator(".worked-picture").count(),1);
  await proceed(frame);
  await proceed(frame);
  await pin("F").waitFor();
  await proceed(frame);
  await attempt(frame,{equal:"both",gap:0});
  assert.equal(await frame.locator(".workpad:visible [data-check=retry]").count(),2);
  await snap("wege");
  await check({equal:"roads",gap:2},/gezeigt/);
  await see("beleg",false);
}
