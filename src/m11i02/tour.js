import { attempt,proceed } from "../../tools/math/worksheet.js";
import { dial } from "../../tools/math/scale.js";
export default async function(ctx){
  const {frame,page,size,assert,snap,bounds}=ctx;
  for(const [i,[k,v,answer]] of [[3,21,{mean:3}],[6,42,{band:"root"}],[6,24,{larger:"lots"}]].entries()){
    const canvas=frame.locator(".illustration canvas");
    await canvas.scrollIntoViewIfNeeded();
    const r=await canvas.boundingBox();
    const x=r.x+r.width*(75+621*(k+.5)/21)/760,y=r.y+r.height*242/400;
    if(size==="phone")await page.touchscreen.tap(x,y);else await page.mouse.click(x,y);
    assert.equal(await frame.getByRole("slider",{name:"Modus"}).inputValue(),String(k));
    if(!i){await dial(frame,"Varianz",14);await attempt(frame,answer);
      assert.match(await frame.locator(".result:visible").innerText(),/Varianz/);}
    await dial(frame,"Varianz",v);await attempt(frame,answer);
    assert.match(await frame.locator(".result:visible").innerText(),/gezeigt/);
    await bounds();await snap("verteilung"+i);await proceed(frame);
  }
  const c=frame.locator(".spot-map canvas");await c.scrollIntoViewIfNeeded();
  const r=await c.boundingBox();
  for(const n of [3,2]){
    const x=r.x+r.width*(85+623*(n+.5)/6)/760,y=r.y+r.height*350/400;
    if(size==="phone")await page.touchscreen.tap(x,y);else await page.mouse.click(x,y);
    assert.equal(await frame.getByRole("button",{name:"k = "+n+" ·"}).getAttribute("aria-pressed"),"true");
  }
  await attempt(frame,{middle:"2,5",possible:"no"});
  assert.match(await frame.locator(".result:visible").innerText(),/gezeigt/);
  await bounds();await snap("beleg");
}
