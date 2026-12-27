import { argument } from "../../tools/math/argument.js";
import { attempt,proceed } from "../../tools/math/worksheet.js";
export default async function(ctx){
  const {frame,assert,snap}=ctx;
  await argument(ctx,{order:["parallel","right","left","all"],bad:"example",reason:/Messung/,
    free:"Ziehe durch C die Parallele zu AB. Die beiden Basiswinkel sind Wechselwinkel an AC und BC. Zusammen mit dem Innenwinkel bei C bilden sie 180 Grad."});
  await proceed(frame);
  await attempt(frame,{angle:52,claim:"yes"});
  assert.equal(await frame.locator("[data-check=retry]").count(),2);
  await attempt(frame,{angle:40,claim:"no"});
  await frame.locator(".illustration").scrollIntoViewIfNeeded();
  await snap("schief");
}
