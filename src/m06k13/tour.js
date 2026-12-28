import {attempt,proceed,selfCheck} from "../../tools/math/worksheet.js";

export default async function({assert,bounds,frame,snap,size}){
  const panel=frame.locator(".workpad:visible"),note=panel.locator(".result");
  const button=text=>frame.getByRole("button",{name:text,exact:true});
  const wait=()=>frame.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
  const field=i=>frame.getByRole("textbox",{name:"Tag "+i+" in Millimetern"});
  const mark=i=>button("Tag "+i+" fehlt");
  const submit=panel.locator("[type=submit]");
  async function answer(values,expected){
    await attempt(frame,values);
    if(expected instanceof RegExp){
      await note.waitFor();
      assert.match(await note.innerText(),expected);
    }else{
      assert.equal(await panel.locator("[data-check=retry]").count(),expected);
    }
    await bounds();
  }
  async function look(name,seconds){
    const graphic=note.locator("canvas");
    await graphic.waitFor();
    const calm=await frame.evaluate(()=>matchMedia("(prefers-reduced-motion: reduce)").matches);
    const slider=note.getByRole("slider",{name:"Zeit der Erklärung"});
    if(calm)await slider.waitFor({state:"hidden"});
    else{
      await slider.waitFor();
      await slider.evaluate((range,t)=>{
        range.value=t===undefined?range.max:t;
        range.dispatchEvent(new Event("input",{bubbles:true}));
      },seconds);
    }
    await wait();
    assert.ok(await graphic.evaluate(c=>c.getBoundingClientRect().top>=-1&&c.getBoundingClientRect().bottom<=innerHeight+1),"Verdeckte Erklärung · "+name);
    await snap(name);
  }
  await answer({dry:"both",n:5},2);
  await answer({dry:"one",n:4},/zweiter Null/);
  await look("luecke");await proceed(frame);
  await answer({median:1,mean:"14/5"},2);
  await answer({median:3,mean:"14:4"},/3,5/);
  await look("median");await proceed(frame);
  await answer({count:5,sum:16,median:4,mean:"3,2"},3);
  assert.match(await panel.innerText(),/trockenen Tag erfinden/);
  await answer({count:4,sum:16,median:"7/2",mean:4},/1 · 2 · 5 · 8/);
  await look("beispiel",4.66);
  if(size==="phone")await button("Eigene Reihe").tap();else await button("Eigene Reihe").press("Space");
  await note.waitFor({state:"hidden"});
  assert.equal(await panel.locator("[data-check=ok]").count(),0);
  const draft=async()=>panel.locator(".entry input").evaluateAll(nodes=>nodes.map(input=>input.value));
  assert.deepEqual(await draft(),["","","",""]);
  assert.ok(await submit.isDisabled());
  await field(1).fill("0");await field(2).fill("0,1");await field(3).fill("4");await mark(3).click();
  assert.ok(await field(3).isDisabled());
  await field(4).fill("2.4");
  for(const s of ["-1","1,23","4+5","100"]){
    await field(5).fill(s);
    assert.ok(await submit.isDisabled());
    assert.match(await frame.locator(".reading-info").innerText(),/Tag 5/);
  }
  await snap("offen");
  await field(5).fill("8");
  await mark(4).click();assert.ok(await submit.isDisabled());
  await mark(4).click();assert.ok(await submit.isEnabled());
  assert.equal(await field(4).inputValue(),"2.4");
  await panel.locator('[name$="-sum"]').fill("10,5");
  await button("Beispiel").click();
  assert.deepEqual(await draft(),["4","16","7/2","4"]);
  await button("Eigene Reihe").click();
  assert.deepEqual(await draft(),["","10,5","",""]);
  assert.equal(await field(2).inputValue(),"0,1");
  assert.equal(await mark(3).getAttribute("aria-pressed"),"true");
  await wait();await snap("eigene");
  await answer({count:3,sum:16,median:"2,625",mean:"3,5"},4);
  assert.match(await panel.innerText(),/Nullwert/);
  await answer({count:4,sum:"10,5",median:"5/4",mean:"10,5/4"},/2,625 mm/);
  await look("sortiert",4.57);await look("ausgleich",7.7);await look("mitten");
  await mark(3).click();
  assert.ok(await note.isHidden());
  assert.equal(await field(3).inputValue(),"4");
  assert.equal(await panel.locator("[data-check=ok]").count(),0);
  assert.equal(await frame.locator(".worked-picture").count(),0);
  await answer({count:5,sum:14.5,median:2.4,mean:"2,90"},/2,9 mm/);
  await look("fuenf");await proceed(frame);
  await button("Zurück").click();
  assert.equal(await field(3).inputValue(),"4");
  assert.equal(await frame.locator(".worked-picture").count(),1);
  for(let i=1;i<=5;i++)await field(i).fill("0");
  await answer({count:5,sum:0,median:0,mean:0},/0 mm : 5 = 0 mm/);
  await look("trocken");
  for(let i=1;i<=5;i++)await field(i).fill(i===1?"99,8":"99,9");
  await mark(3).click();
  await answer({count:4,sum:0,median:0,mean:0},3);
  await button("Lösung vergleichen").click();
  assert.match(await note.innerText(),/399,5 mm : 4 = 99,875 mm/);
  await selfCheck(frame);
  await look("hoch");await proceed(frame);
  await answer({missing:0,allMean:3.5,allMedian:3},3);
  await answer({missing:16,allMean:6,allMedian:4},/16 mm/);
  await look("nachtrag");await proceed(frame);
  await answer({floor:3,small:-1,ceiling:9,large:5.5,why:"highest"},5);
  await answer({floor:5,small:5,ceiling:6,large:6,why:"three"},/höchstens zwei/);
  await answer({small:"1/2",large:"99,9"},/höchstens zwei/);
  await look("beleg");
}
