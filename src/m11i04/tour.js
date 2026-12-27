import { attempt,proceed } from "../../tools/math/worksheet.js";
import { dial } from "../../tools/math/scale.js";
export default async function({assert,frame,bounds,snap,page,size}){
  for(const [i,[mistake,answer]] of [
    [{mu:8,variance:6,sd:"1.73"},{mu:6,variance:3,sd:"sqrt(3)"}],
    [{mean:6,low:3,high:9},{mean:6,low:"6-√3",high:"(12+sqrt(12))/2"}]
  ].entries()){
    await attempt(frame,mistake);
    assert.ok(await frame.locator(".workpad:visible [data-check=retry]").count());
    await attempt(frame,answer);
    assert.match(await frame.locator(".result:visible").innerText(),/gezeigt/);
    await bounds();await snap("mass"+i);await proceed(frame);
  }
  await dial(frame,"Erste Kopfzahl",4);await dial(frame,"Letzte Kopfzahl",7);
  await attempt(frame,{mass:"2508/4096"});
  assert.match(await frame.locator(".result:visible").innerText(),/Mitte/);
  const c=frame.locator(".illustration canvas");
  await c.scrollIntoViewIfNeeded();
  const r=await c.boundingBox(),x=r.x+r.width*(83+625*5.5/13)/760,y=r.y+r.height*320/400;
  if(size==="phone")await page.touchscreen.tap(x,y);else await page.mouse.click(x,y);
  assert.equal(await frame.getByRole("slider",{name:"Erste Kopfzahl"}).inputValue(),"5");
  await attempt(frame,{mass:"627/1024"});
  assert.match(await frame.locator(".result:visible").innerText(),/gezeigt/);
  await bounds();await snap("beleg");
}
