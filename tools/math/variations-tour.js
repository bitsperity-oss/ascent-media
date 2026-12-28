// Reusable black-box tour of a collection of alternate worksheets in
// the locked Ascent frame. Expected answers come from the work's tour.
import {attempt} from "./worksheet.js";

export async function variationsTour({assert,bounds,frame,snap},{sheets,wrong,correction,other,second,expected,edit,key}){
  const button=(name,root=frame)=>root.getByRole("button",{name,exact:true});
  const panel=frame.locator(".workpad"),note=panel.locator(".result");
  const ready=async()=>frame.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
  const field=id=>panel.locator('[name$="-'+id+'"]');
  const current=async n=>assert.equal(await frame.locator("main").getAttribute("data-step"),String(n+1));
  const controls=frame.locator(".series nav button"),len=sheets[0].length;
  async function solve(values,pattern=/gezeigt/){
    await attempt(frame,values);
    await note.waitFor();
    assert.match(await note.innerText(),pattern);
    await bounds();
  }
  async function still(label){
    const range=frame.locator(".illustration input[type=range]");
    await ready();
    if(await range.isVisible()){
      await range.evaluate(slider=>{
        slider.value=slider.max;slider.dispatchEvent(new Event("input",{bubbles:true}));
      });
    }
    await ready();
    await frame.locator(".illustration").evaluate(el=>el.scrollIntoView({block:"start"}));
    await snap(label);
  }

  assert.equal(await controls.count(),len);
  await attempt(frame,{});
  assert.equal(await panel.locator('[data-check=empty]').count(),Object.keys(sheets[0][0]).length);
  await attempt(frame,wrong);
  assert.ok(await panel.locator('[data-check=retry]').count()>0);
  assert.equal(await note.isVisible(),false);
  await snap("verwechslung");
  await button("Hinweis").click();
  await panel.locator(".hint").waitFor();
  await button("Lösungsweg ansehen").click();
  await note.waitFor();
  assert.match(await note.innerText(),/Zum Vergleichen/);
  assert.equal(await controls.first().getAttribute("data-done"),null);
  await still("weg");
  await button("Ähnliche Aufgabe ohne Hilfe",note).click();
  await current(other);
  assert.equal(await field(key).inputValue(),"");
  assert.equal(await panel.locator(".hint").isVisible(),false);
  await solve(second,/Selbstständig gezeigt/);
  await still("neue-probe");
  assert.equal(await frame.locator("footer button:visible").count(),1);
  await button("Zur eigenen Aufgabe").click();
  await current(0);
  assert.equal(await field(key).inputValue(),String(wrong[key]));
  assert.match(await note.innerText(),/Zum Vergleichen/);
  await solve(correction,/Mit Hilfe gezeigt/);
  assert.equal(await controls.first().getAttribute("data-done"),"assisted");
  await field(key).fill(edit);
  assert.equal(await controls.first().getAttribute("data-done"),null);
  assert.equal(await note.isVisible(),false);
  await solve(correction,/Mit Hilfe gezeigt/);

  for(const [j,row] of sheets.entries()){
    if(j)await frame.locator(".series select").selectOption(String(j));
    for(const [i,answer] of row.entries()){
      await controls.nth(i).click();
      const n=j*len+i;
      await current(n);
      const old=n===other||n===0;
      if(old)assert.match(await note.innerText(),/gezeigt/);
      else{
        assert.equal(await field(key).inputValue(),"");
        await solve(answer,/Selbstständig gezeigt/);
      }
      const result=await note.innerText();
      if(expected?.[n])assert.match(result,expected[n]);
      if(j===0||j===2)await still("blatt-"+j+"-"+i);
      assert.equal(await controls.nth(i).getAttribute("data-done"),n?"solo":"assisted");
    }
    if(j===0){
      await frame.locator("footer .controls button").first().click();
      await current(len-2);
      await button("Nächste Aufgabe",note).click();
      await current(len-1);
    }
    assert.equal(await frame.locator("footer .continue:visible").count(),1);
  }
  await bounds();
}
