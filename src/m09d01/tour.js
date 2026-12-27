import { dial } from "../../tools/math/scale.js";
export default async function({assert,frame,size,bounds,snap}){
  const state=()=>frame.locator(".remark").innerText();
  const before=await state();
  await dial(frame,"Höhe",12);await dial(frame,"Seitlich",7);await dial(frame,"Öffnung",10);
  assert.match(await state(),/10,95/);await snap("weit");
  await dial(frame,"Seitlich",-7);assert.match(await state(),/10,95/);
  const c=frame.locator("canvas");await c.scrollIntoViewIfNeeded();
  const b=await c.boundingBox();
  async function tap(x,y){
    const opts={position:{x:b.width*x/760,y:b.height*y/400}};
    if(size==="phone")await c.tap(opts);else await c.click(opts);
  }
  await tap(380,120);assert.match(await state(),/0 \| 2/);
  await tap(516,214);assert.match(await state(),/5,66/);await snap("linse");
  await dial(frame,"Höhe",4);await dial(frame,"Öffnung",2);
  assert.match(await state(),/2,83/);await snap("eng");await bounds();
  await frame.getByRole("button",{name:"Zurücksetzen"}).click();
  assert.equal(await state(),before);
}
