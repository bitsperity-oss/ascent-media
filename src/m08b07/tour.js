import { argument } from "../../tools/math/argument.js";
import { attempt,proceed } from "../../tools/math/worksheet.js";
export default async function(ctx){
  const {assert,frame}=ctx;
  await attempt(frame,{example:"12",all:"2n"});
  assert.equal(await frame.locator("[data-check=retry]").count(),2);
  await attempt(frame,{example:"49-36",all:"(n+1)(n+1)-n²"});await proceed(frame);
  await argument(ctx,{order:["even","gap","expand","cancel","finish"],bad:"example",reason:/ersten vier/,
    free:"Bei jedem ganzen n ab null bilden zwei n lange Streifen und eine zusätzliche Ecke den Rand. Die 2n Steine lassen sich paaren. Mit der einzelnen Ecke sind es immer ungerade viele."});
}
