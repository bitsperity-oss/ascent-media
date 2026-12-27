import { argument } from "../../tools/math/argument.js";
import { proceed,attempt } from "../../tools/math/worksheet.js";
import { viewDrawing } from "../../tools/math/board.js";
export default async function(ctx){
  const {frame,assert}=ctx;
  await argument(ctx,{bad:"guess",reason:/schiefen/,order:["same","middle","congruent","equal","right"],
    free:"CH gehört zu beiden Dreiecken. CA = CB und die eingeschlossenen Winkel bei C sind gleich. Nach SWS sind die Teildreiecke kongruent. Die gleich großen Nebenwinkel an H sind deshalb je 90 Grad."});
  await viewDrawing(ctx,"lot");
  await proceed(frame);
  await attempt(frame,{why:"same",k:2,width:16});
  assert.equal(await frame.locator("[data-check=retry]").count(),3);
  await attempt(frame,{why:"angles",k:"1/2",width:4});
  assert.match(await frame.locator(".workpad:visible .result").innerText(),/gezeigt/);
  await viewDrawing(ctx,"leiste");
}
