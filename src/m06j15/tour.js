import {attempt,proceed} from "../../tools/math/worksheet.js";

export default async function({assert,bounds,frame,snap,size}){
  const panel=frame.locator(".workpad:visible"),note=panel.locator(".result");
  const held=async()=>frame.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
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
  const slider=frame.locator(".adjust-row [type=range]");
  const set=async n=>{
    await slider.evaluate((r,v)=>{r.value=v;r.dispatchEvent(new Event("input",{bubbles:true}));},n);
    await held();
  };
  await set(8);
  await answer({level:220,next:"more"},/ragt noch/);
  await slider.scrollIntoViewIfNeeded();
  await snap("spitze");
  await slider.press("End");
  await answer({level:225,next:"steady"},/Stufe davor/);
  await set(9);
  await answer({level:220,next:"more"},2);
  await answer({level:225,next:"steady"},/gezeigt/);
  await see("unter");
  await set(60);await answer({limit:235},/über/);
  await set(51);await answer({limit:235},/weniger als/);
  await set(46);await answer({limit:235},/viel Platz/);
  await slider.press("ArrowRight");
  await answer({limit:255},/gezeigt/);
  await see("rand");
  await answer({remains:280,small:20},2);
  await snap("becher");
  await answer({remains:265,small:35},/gezeigt/);
  await see("ueberlauf");
  await answer({later:45,earlier:35,proof:"first"},3);
  await answer({later:35,earlier:45,proof:"both"},/gezeigt/);
  await see("tropfen");
  const button=text=>frame.getByRole("button",{name:text,exact:true});
  const field=i=>frame.getByRole("textbox",{name:["Vor dem Eintauchen","Mit dem Stein","Nach dem Herausheben"][i]+" in Millilitern"});
  const action=panel.locator("[type=submit]");
  const restore=async (n,mode)=>{
    assert.equal(await panel.locator(".entry input").inputValue(),n);
    const checked=await panel.locator(".option input:checked").evaluateAll(nodes=>nodes.map(r=>r.value));
    assert.deepEqual(checked,mode?[mode]:[]);
  };
  await answer({rise:0,verdict:"open"},2);
  await answer({rise:32,verdict:"same"},/32 cm³/);
  await see("beispiel",false);
  if(size==="phone")await button("Eigene Reihe").tap();else await button("Eigene Reihe").press("Space");
  await restore("",null);
  assert.ok(await action.isDisabled());
  await field(0).fill("133");
  await field(1).fill("123");
  await field(2).fill("133");
  assert.ok(await action.isDisabled());
  assert.match(await frame.locator(".reading-info").innerText(),/Anstieg/);
  await field(1).fill("150");
  await field(2).fill("134");
  assert.match(await frame.locator(".reading-info").innerText(),/mehr/);
  await field(2).fill("129");
  await held();
  await snap("eigene");
  await answer({rise:4,verdict:"same"},2);
  await answer({rise:17,verdict:"loss"},/4 ml weniger/);
  await see("verlust",false);
  await button("Beispiel").click();await restore("32","same");
  await button("Eigene Reihe").click();await restore("17","loss");
  await button("Nach dem Herausheben fehlt").click();
  await answer({rise:17,verdict:"open"},/Kontrolle/);
  await see("offen",false);
  await button("Nach dem Herausheben fehlt").click();
  assert.equal(await field(2).inputValue(),"129");
  await field(2).fill("133");
  await answer({rise:17,verdict:"same"},/17 cm³/);
  await see("geprueft");
  await answer({cork:274,reason:"unseen"},2);
  await snap("korken");
  await answer({cork:24,reason:"dry"},/gezeigt/);
  await see("paar",false);
}
