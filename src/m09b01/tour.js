import { dial } from "../../tools/math/scale.js";
export default async function({assert,frame,size,bounds,snap}){
  const state=()=>frame.locator(".remark").innerText();
  const before=await state();
  await dial(frame,"Ausschnitt",16);assert.equal(await state(),before);
  await snap("nah");
  await dial(frame,"Erste Marke",4);await dial(frame,"Zweite Marke",4);
  assert.match(await state(),/eben/);
  await snap("eben");
  const c=frame.locator("canvas");await c.scrollIntoViewIfNeeded();
  const b=await c.boundingBox(),opts={position:{x:b.width*212/760,y:b.height*152/400}};
  if(size==="phone")await c.tap(opts);else await c.click(opts);
  assert.match(await state(),/fällt/);await snap("senke");await bounds();
  await frame.getByRole("button",{name:"Zurücksetzen"}).click();
  assert.equal(await state(),before);
}
