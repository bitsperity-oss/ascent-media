import {attempt,proceed} from "../../tools/math/worksheet.js";

export default async function({assert,bounds,frame,snap,size}){
  const panel=frame.locator(".workpad:visible"),result=panel.locator(".result");
  const tiles=frame.locator(".spot-map button");
  const held=async()=>frame.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
  async function pick(...places){
    for(const id of places){
      const button=frame.getByRole("button",{name:new RegExp("^"+id+" ·")});
      if(size==="phone")await button.tap();else await button.press("Space");
    }
    await held();
  }
  async function answer(values,expected=/gezeigt/){
    await attempt(frame,values);
    if(expected instanceof RegExp){
      await result.waitFor();
      assert.match(await result.innerText(),expected);
    }else assert.equal(await panel.locator("[data-check=retry]").count(),expected);
    await bounds();
  }
  async function see(name,next=true,labels){
    const graphic=result.locator("canvas");
    await graphic.waitFor();
    const calm=await frame.evaluate(()=>matchMedia("(prefers-reduced-motion: reduce)").matches);
    const slider=result.getByRole("slider",{name:"Zeit der Erklärung"});
    if(calm)await slider.waitFor({state:"hidden"});
    else{
      await slider.waitFor();
      await slider.evaluate(range=>{
        range.value=range.max;
        range.dispatchEvent(new Event("input",{bubbles:true}));
      });
    }
    await held();
    if(labels)assert.match(await graphic.getAttribute("aria-label"),labels);
    assert.ok(await graphic.evaluate(c=>c.getBoundingClientRect().top>=-1&&c.getBoundingClientRect().bottom<=innerHeight+1),"Verdeckte Erklärung · "+name);
    await snap(name);
    if(next)await proceed(frame);
  }
  await answer({size:4,ink:"all"},2);
  assert.match(await panel.innerText(),/Vier Farben/);
  await answer({size:"24/4",ink:"S"});
  await see("farben");
  assert.equal(await tiles.count(),20);
  await answer({least:2},/Tippe/);
  await pick("A1","D3");
  await answer({least:2},/nur noch 5 Sonnen/);
  await pick("A1","A3");
  await answer({least:2},/fehlt ein Blatt/);
  await pick("D3","E2");
  await snap("neue");
  await answer({least:1},1);
  await answer({least:2});
  await see("alle",false,/A3 und E2/);
  await pick("A3","E2","D3","F3");
  assert.equal(await result.locator("canvas").count(),0);
  await answer({least:2});
  await see("andere",true,/D3 und F3/);
  assert.equal(await tiles.count(),24);
  await pick("B1","B2","C1","C2","B3","C3");
  await answer({proof:"touch"},/hochkant/);
  await pick("C3","D4");
  await answer({proof:"edge"},/Ecke/);
  await pick("D4");
  await answer({proof:"size"},/5 Felder/);
  await pick("A1");
  await snap("form");
  await answer({proof:"size"});
  await see("legen",false,/B1, B2, C1, C2, B3, A1/);
  await pick("C2","B3","B2","D1","E1","F1");
  await answer({proof:"size"});
  await see("reihe",false,/B1, C1, A1, D1, E1, F1/);
  await frame.getByRole("button",{name:"Zurück",exact:true}).click();
  assert.equal(await tiles.and(frame.locator("[aria-pressed=true]")).count(),2);
  await proceed(frame);
  assert.equal(await tiles.and(frame.locator("[aria-pressed=true]")).count(),6);
  await proceed(frame);
  await answer({objects:"1/4",area:"1/13"},2);
  assert.match(await panel.innerText(),/Platz/);
  await answer({objects:"1/13",area:"4/16"});
  await see("anzahl");
  await snap("ecken");
  await answer({squares:6,fraction:"6/20",pot:"need"},3);
  assert.match(await panel.innerText(),/zwanzig/);
  await answer({squares:4,fraction:"1/4",pot:"fits"});
  await see("gold",false);
}
