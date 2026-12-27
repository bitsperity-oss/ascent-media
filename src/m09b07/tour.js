import { attempt,proceed } from "../../tools/math/worksheet.js";
import { viewDrawing } from "../../tools/math/board.js";
export default async function(ctx){
  const {frame,size,assert,bounds}=ctx;
  await attempt(frame,{x:"18sin(12)",h:"18*tan(12)"});
  assert.equal(await frame.locator("[data-check=retry]").count(),2);
  await attempt(frame,size==="phone"?{x:"17,61",h:"3,74"}:{x:"18 cos(12°)",h:"18*sin(12)"});
  await viewDrawing(ctx,"pfad");await proceed(frame);
  await attempt(frame,{a:12,s:18,why:"wrong"});
  assert.equal(await frame.locator(".workpad:visible [data-check=retry]").count(),3);
  await attempt(frame,{a:"arcsin(17,61/3,74)"});
  assert.equal(await frame.locator("[data-check=syntax]").count(),1);
  await attempt(frame,{a:"arctan(3,74/17,61)",s:"sqrt(3,74^2 + 17,61²)",why:"round"});
  assert.match(await frame.locator(".result:visible").innerText(),/11,99/);
  await viewDrawing(ctx,"rundung");await bounds();
}
