import { attempt,proceed } from "../../tools/math/worksheet.js";
import { dial } from "../../tools/math/scale.js";
import { viewDrawing } from "../../tools/math/board.js";
export default async function(ctx){
  const {frame,assert,bounds}=ctx;
  for(const [i,answer] of [{inside:"6",outside:"12*tan(30°)"},{inside:"6,212",outside:"6,431"},{inside:"48*sin(7.5)",outside:"6,319"}].entries()){
    await attempt(frame,answer);
    assert.match(await frame.locator(".result:visible").innerText(),/Umlauf/);
    await dial(frame,"Halbwinkel α",[60,30,15][i]);
    await viewDrawing(ctx,"zaun"+i);
    await attempt(frame,answer);
    await proceed(frame);
  }
  await attempt(frame,{pi:"narrow",care:"same"});
  assert.equal(await frame.locator(".workpad:visible [data-check=retry]").count(),2);
  await attempt(frame,{pi:"sure",care:"distance"});
  assert.match(await frame.locator(".result:visible").innerText(),/gezeigt/);
  await viewDrawing(ctx,"daten");await bounds();
}
