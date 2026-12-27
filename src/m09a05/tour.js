import { attempt,proceed } from "../../tools/math/worksheet.js";
import { dial } from "../../tools/math/scale.js";
import { viewDrawing } from "../../tools/math/board.js";
export default async function(ctx){
  const {frame,assert,bounds}=ctx;
  await attempt(frame,{sum:169,largest:169,proof:"right"});
  assert.match(await frame.locator(".issue").innerText(),/Abstand zu B/);
  await dial(frame,"Seitlich ab A",0);await dial(frame,"Abstand zu AB",5);
  await attempt(frame,{sum:"5²+12²",largest:"13²",proof:"measure"});
  assert.equal(await frame.locator("[data-check=retry]").count(),1);
  await attempt(frame,{proof:"right"});await viewDrawing(ctx,"zaun");
  for(const [squared,length,id] of [["a²+b²",13,"c"],["c²-a²",5,"b"],["c*c-b*b",12,"a"]]){
    await proceed(frame);await attempt(frame,{squared:"a+b",length:-length});
    assert.equal(await frame.locator(".workpad:visible [data-check=retry]").count(),2);
    await attempt(frame,{squared,length});
    assert.match(await frame.locator(".result:visible").innerText(),/gezeigt/);
    await viewDrawing(ctx,id);await bounds();
  }
}
