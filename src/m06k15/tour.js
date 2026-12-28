import {attempt,proceed} from "../../tools/math/worksheet.js";

export default async function({assert,bounds,frame,snap,size}){
  const panel=frame.locator(".workpad:visible"),note=panel.locator(".result");
  const targets=frame.locator(".spot-map button");
  const held=async()=>frame.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
  async function pick(...places){
    for(const n of places){
      const button=targets.nth(n-1);
      if(size==="phone")await button.tap();else await button.press("Space");
    }
  }
  async function answer(values,expected){
    await attempt(frame,values);
    if(expected instanceof RegExp){
      await note.waitFor();
      assert.match(await note.innerText(),expected);
    }else assert.equal(await panel.locator("[data-check=retry]").count(),expected);
    await bounds();
  }
  async function see(name,next=true){
    const graphic=note.locator("canvas");
    await graphic.waitFor();
    const calm=await frame.evaluate(()=>matchMedia("(prefers-reduced-motion: reduce)").matches);
    const slider=note.getByRole("slider",{name:"Zeit der Erklärung"});
    if(calm)await slider.waitFor({state:"hidden"});
    else{
      await slider.waitFor();
      await slider.evaluate(range=>{
        range.value=range.max;
        range.dispatchEvent(new Event("input",{bubbles:true}));
      });
    }
    await held();
    assert.ok(await graphic.evaluate(c=>c.getBoundingClientRect().top>=-1&&c.getBoundingClientRect().bottom<=innerHeight+1),"Verdeckte Erklärung · "+name);
    await snap(name);
    if(next)await proceed(frame);
  }
  await answer({count:1},/ganz nach links/);
  await pick(1,4);
  await answer({count:1},/Platz 3/);
  await pick(3,6,4,7,5,7,6,8,7,8);
  assert.match(await frame.locator(".arrange-state").innerText(),/32 · 44 · 46 · 50 · 52 · 56 · 60 · 68/);
  await answer({count:1},1);
  await answer({count:2},/gezeigt/);
  await see("geordnet");
  await pick(3,4);await answer({median:48},/von links/);
  await pick(5);await answer({median:"(52+50)/2"},/gezeigt/);
  await see("mitte");
  await answer({low:38,high:60},2);
  await answer({low:45,high:58},/gezeigt/);
  await see("haelften");
  const handles=frame.locator(".adjust-row [type=range]");
  const mark=(i,n)=>handles.nth(i).evaluate((r,v)=>{
    r.value=v;r.dispatchEvent(new Event("input",{bubbles:true}));
  },n);
  await snap("ansatz");
  await mark(0,43);
  await answer({width:36},/Ordne/);
  await mark(0,32);
  await answer({width:36},/Unteres Quartil/);
  await mark(1,45);
  await handles.nth(2).press("ArrowRight");
  await mark(3,58);await mark(4,68);
  await held();
  await snap("diagramm");
  await answer({width:36},1);
  await answer({width:"58-45"},/gezeigt/);
  await see("fuenf");
  await answer({a:"56,5",b:60},2);
  await answer({a:58,b:59},1);
  assert.match(await panel.innerText(),/116/);
  await answer({a:57,b:59},/gezeigt/);
  await see("unterschied",false);
  await panel.locator('[name$="-a"]').fill("58");
  assert.equal(await panel.locator("[data-check=ok]").count(),0);
  await note.waitFor({state:"hidden"});
  await answer({a:58,b:58},/gezeigt/);
  await see("doppelt",false);
  await frame.getByRole("button",{name:"Zurück",exact:true}).click();
  assert.deepEqual(await handles.evaluateAll(nodes=>nodes.map(r=>r.valueAsNumber)),[32,45,51,58,68]);
  await proceed(frame);
  assert.equal(await panel.locator('[name$="-a"]').inputValue(),"58");
  assert.equal(await panel.locator('[name$="-b"]').inputValue(),"58");
  // Returning deliberately restores the question at the top. Revisit the answer below it.
  await note.locator("canvas").scrollIntoViewIfNeeded();
  await see("rueckweg");
  await answer({lower:7,upper:14,inside:4,why:"half"},4);
  await snap("letzte");
  await answer({lower:8,upper:12,inside:5,why:"tie"},/gezeigt/);
  await see("zeiten",false);
}
