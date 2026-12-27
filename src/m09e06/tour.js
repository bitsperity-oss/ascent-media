import { attempt,proceed } from "../../tools/math/worksheet.js";
import { dial } from "../../tools/math/scale.js";
import { viewDrawing } from "../../tools/math/board.js";
export default async function(ctx){
  const {frame,assert,bounds}=ctx;
  await attempt(frame,{test:-1,in:"between"});
  assert.match(await frame.locator(".workpad:visible").innerText(),/linke Ufer/);
  await dial(frame,"Links A",-4);await dial(frame,"Rechts B",24);
  await viewDrawing(ctx,"skala");
  await attempt(frame,{test:-1});await proceed(frame);
  await attempt(frame,{a:"-0,4",b:"2,4",ends:"both"});
  assert.equal(await frame.locator(".workpad:visible [data-check=retry]").count(),3);
  await attempt(frame,{a:"(2-√8)/2",b:"1+sqrt(2)",ends:"open"});
  assert.match(await frame.locator(".result:visible").innerText(),/gezeigt/);
  await viewDrawing(ctx,"offen");await bounds();
}
