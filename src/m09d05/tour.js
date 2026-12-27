import { attempt,proceed } from "../../tools/math/worksheet.js";
import { viewDrawing } from "../../tools/math/board.js";
export default async function(ctx){
  const {frame,assert,bounds,size}=ctx;
  await attempt(frame,{add:16,vertex:"2x²−8x+6"});
  assert.match(await frame.locator(".workpad:visible").innerText(),/Funktion stimmt/);
  await attempt(frame,{add:"(-2)^2",vertex:"2(x-2)^2-2"});
  await viewDrawing(ctx,"quadrat");await proceed(frame);
  await attempt(frame,{roots:"3",fact:"(x-1)(x-3)",axis:3});
  assert.equal(await frame.locator(".workpad:visible [data-check=retry]").count(),3);
  await attempt(frame,{roots:"3;1",fact:"2(x-3)(x-1)",axis:6});
  await viewDrawing(ctx,"produkt");await proceed(frame);
  const c=frame.locator(".coord-plane");await c.scrollIntoViewIfNeeded();
  const b=await c.boundingBox();
  for(const [x,y] of [[2,-2],[1,0],[3,0]]){
    const opts={position:{x:b.width*(178+x*100)/760,y:b.height*(48+(7-y)*29.2)/400}};
    if(size==="phone")await c.tap(opts);else await c.click(opts);
  }
  await attempt(frame,{});
  assert.match(await frame.locator(".result:visible").innerText(),/gezeigt/);
  await viewDrawing(ctx,"graph");await bounds();
}
