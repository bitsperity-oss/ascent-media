import { attempt,proceed } from "../../tools/math/worksheet.js";
import { dial } from "../../tools/math/scale.js";
export default async function({assert,frame,size,bounds,snap}){
  await dial(frame,"A · oben",15);await dial(frame,"B · rechts",5);
  await attempt(frame,{axes:"volume",probe:"3"});
  assert.match(await frame.locator(".issue").innerText(),/Anfangsvolumen/);
  const c=frame.locator("canvas");await c.scrollIntoViewIfNeeded();
  const b=await c.boundingBox(),opts={position:{x:b.width*70/760,y:b.height*94/400}};
  if(size==="phone")await c.tap(opts);else await c.click(opts);
  assert.equal(await frame.getByRole("slider",{name:"A · oben",exact:true}).inputValue(),"18");
  await dial(frame,"B · rechts",6);await attempt(frame,{axes:"time",probe:"18-3*4"});
  await c.scrollIntoViewIfNeeded();await snap("linie");await proceed(frame);
  await attempt(frame,{input:"8",output:"21",domain:"six"});
  assert.equal(await frame.locator("[data-check=retry]").count(),3);
  await attempt(frame,{input:"18/3",output:"18",domain:"all"});
  assert.match(await frame.locator(".result:visible").innerText(),/gezeigt/);
  await snap("beleg");await bounds();
}
