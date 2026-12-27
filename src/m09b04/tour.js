import { attempt,proceed } from "../../tools/math/worksheet.js";
import { argument } from "../../tools/math/argument.js";
import { viewDrawing } from "../../tools/math/board.js";
export default async function(ctx){
  const {frame,assert}=ctx;
  await attempt(frame,{s:"a²/c",c:"b/c",rhs:"c"});
  assert.equal(await frame.locator("[data-check=retry]").count(),3);
  await attempt(frame,{s:"a²/c²",c:"(b/c)^2",rhs:"c²/c²"});
  await viewDrawing(ctx,"eins");await proceed(frame);
  await attempt(frame,{inv:"b/c",tan:"b/a",domain:"angle"});
  assert.equal(await frame.locator(".workpad:visible [data-check=retry]").count(),3);
  await attempt(frame,{inv:"c/b",tan:"(a/c)/(b/c)",domain:"positive"});
  await viewDrawing(ctx,"tan");await proceed(frame);
  await argument(ctx,{order:["cos","sum","sin","beta","finish"],bad:"swap",reason:/Hypotenuse bleibt/,
    free:"Die Winkelsumme ist 180°. Also β = 90° − α. Gegenüber β und an α liegt b. Mit der gemeinsamen Hypotenuse c folgt sin(90° − α) = sin β = b/c = cos α."});
}
