import { dial } from "../../tools/math/scale.js";
import { attempt,proceed,worksheet } from "../../tools/math/worksheet.js";
import { viewDrawing } from "../../tools/math/board.js";
export default async function(ctx){
  const {frame,size,assert,page}=ctx;
  await attempt(frame,{gap:4});
  assert.match(await frame.locator(".result").innerText(),/1\/216/);
  const c=frame.locator("canvas");await c.scrollIntoViewIfNeeded();
  const b=await c.boundingBox(),pos={position:{x:b.width*323/760,y:b.height*254/400}};
  if(size==="phone")await c.tap(pos);else await c.click(pos);
  assert.equal(await frame.getByRole("slider",{name:"Marke A"}).inputValue(),"4");
  await attempt(frame,{gap:4});
  assert.match(await frame.locator(".result").innerText(),/125\/216/);
  await dial(frame,"Marke B",8);await attempt(frame,{gap:8});
  assert.equal(await frame.locator("[data-check=retry]").count(),1);
  await page.emulateMedia({reducedMotion:"reduce"});
  await attempt(frame,{gap:4});
  await viewDrawing(ctx,"skala");await proceed(frame);
  await worksheet(ctx,[{mistake:{a:4,b:8,why:"four"},answer:{a:2,b:4,why:"eight"}}]);
}
