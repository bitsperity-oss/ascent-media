import { attempt,proceed } from "../../tools/math/worksheet.js";
import { viewDrawing } from "../../tools/math/board.js";
export default async function(ctx){
  const {frame,size,assert,bounds}=ctx;
  await attempt(frame,{corner:"0|1",x:2,y:8});
  assert.equal(await frame.locator("[data-check=retry]").count(),2);
  const c=frame.locator(".coord-plane");
  await c.scrollIntoViewIfNeeded();
  const b=await c.boundingBox();
  const x=size==="phone"?290:470,y=size==="phone"?76:316;
  const opts={position:{x:b.width*x/760,y:b.height*y/400}};
  if(size==="phone")await c.tap(opts);else await c.click(opts);
  await attempt(frame,{x:"4-(-2)"});
  await viewDrawing(ctx,"bach");await proceed(frame);
  await attempt(frame,{square:196,distance:14,reverse:"new"});
  assert.equal(await frame.locator(".workpad:visible [data-check=retry]").count(),3);
  await attempt(frame,{square:"6²+8²",distance:10,reverse:"same"});
  assert.match(await frame.locator(".result:visible").innerText(),/gezeigt/);
  await viewDrawing(ctx,"rueckweg");await bounds();
}
