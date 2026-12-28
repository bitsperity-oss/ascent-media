import { attempt,proceed } from "../../tools/math/worksheet.js";
export default async function({frame,snap,assert,bounds}){
  for(const [i,answer] of [{space:["RR","RW","WR","WW"],claim:"some"},{space:["RR","RW","WR"],claim:"forced"}].entries()){
    const pick=frame.locator(".urn-draw button");
    await pick.click();
    await attempt(frame,{space:["RR"],claim:i?"both":"all"});
    assert.match(await frame.locator(".workpad:visible .result").innerText(),/beide Züge/);
    await frame.locator(".illustration").scrollIntoViewIfNeeded();
    await frame.locator(".urn-draw button:enabled").waitFor();
    assert.equal((await frame.locator(".draw-note").textContent()).includes("Zurückgelegt"),i===0);
    await snap("zug"+i);
    await pick.click();
    await attempt(frame,{space:["RW","WR"],claim:i?"both":"all"});
    assert.ok(await frame.locator(".workpad:visible [data-check=retry]").count()>=1);
    const note=await frame.locator(".draw-note").textContent();
    assert.match(note,/Gezogen wurde (Rot|Weiß), (Rot|Weiß)/);
    if(i)assert.doesNotMatch(note,/Weiß, Weiß/);
    await attempt(frame,answer);
    assert.match(await frame.locator(".workpad:visible .result").innerText(),/gezeigt/);
    await bounds();
    if(!i)await frame.locator(".draw-note").filter({hasText:"Zurückgelegt"}).waitFor();
    await snap("beleg"+i);
    await frame.locator(".illustration").scrollIntoViewIfNeeded();
    await snap("protokoll"+i);
    if(!i)await proceed(frame);
  }
  await frame.getByRole("button",{name:"Zurück",exact:true}).click();
  assert.ok(await frame.locator(".urn-draw button").isHidden());
  await proceed(frame);
}
