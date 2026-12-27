import { attempt,proceed } from "../../tools/math/worksheet.js";
import { dial } from "../../tools/math/scale.js";
import { viewDrawing } from "../../tools/math/board.js";
export default async function(ctx){
  const {frame,assert,bounds}=ctx;
  await dial(frame,"Seitlich h",-3);await attempt(frame,{log:"left"});
  assert.match(await frame.locator(".issue").innerText(),/Symmetrieachse/);
  await dial(frame,"Seitlich h",3);await dial(frame,"Faktor a",-2);
  await dial(frame,"Höhe k",1);await attempt(frame,{log:"late"});
  assert.equal(await frame.locator("[data-check=retry]").count(),1);
  await attempt(frame,{log:"right"});await viewDrawing(ctx,"stellung");await proceed(frame);
  await attempt(frame,{s:"-3|1",p:"4|-4",order:"minus"});
  assert.equal(await frame.locator(".workpad:visible [data-check=retry]").count(),3);
  await attempt(frame,{s:"3|1",p:"4|-1",order:"other"});
  assert.match(await frame.locator(".result:visible").innerText(),/gezeigt/);
  await viewDrawing(ctx,"spuren");await bounds();
}
