import { attempt,proceed,worksheet } from "../../tools/math/worksheet.js";
import { dial } from "../../tools/math/scale.js";
export default async function(ctx){
  const {frame,size,page,bounds,assert,snap}=ctx;
  await dial(frame,"Lage von III",2);
  await attempt(frame,{reason:"reverse"});
  assert.match(await frame.locator(".result:visible").innerText(),/verfehlt/);
  const c=frame.locator(".illustration canvas");await c.scrollIntoViewIfNeeded();
  const r=await c.boundingBox(),x=r.x+r.width*(60+640*4/12)/760,y=r.y+r.height*329/400;
  if(size==="phone")await page.touchscreen.tap(x,y);else await page.mouse.click(x,y);
  assert.equal(await frame.getByRole("slider",{name:"Lage von III"}).inputValue(),"-2");
  await attempt(frame,{reason:"fixed"});await bounds();await snap("spur");await proceed(frame);
  await worksheet(ctx,[
    {mistake:{line:"t | 2-t | 3-t",proof:"one"},answer:{line:size==="phone"?"t|2−t|1+t":"2-t|t|3-t",proof:"all"}},
    {mistake:{low:0,high:3,a:"2|0|3",b:"-1|3|0"},answer:{low:0,high:2,a:"2|0|3",b:"0|2|1"}},
    {mistake:{length:2},answer:{length:"sqrt(12)",report:"I−II verlangt a = −1. Nur dann schneiden sich alle drei in der Geraden, im Würfel bleiben davon 2√3 m."},self:true}
  ]);
}
