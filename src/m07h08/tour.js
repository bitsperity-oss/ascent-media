import { argument } from "../../tools/math/argument.js";
import { attempt,proceed } from "../../tools/math/worksheet.js";
export default async function(ctx){
  const {frame,assert,snap,page,bounds}=ctx;
  await argument(ctx,{order:["cut","sum","split","finish"],bad:"square",reason:/Spezialfall/,
    free:"AC bildet ABC und ACD. Die Teilwinkel an A und C ergeben die alten Winkel, die anderen bleiben. In beiden Dreiecken je 180°, also 360°."});
  await proceed(frame);
  await page.emulateMedia({reducedMotion:"reduce"});
  await attempt(frame,{d:6,tri:7,sum:1260});
  assert.equal(await frame.locator("[data-check=retry]").count(),3);
  await attempt(frame,{d:5,tri:6,sum:"6*180"});
  await frame.locator(".illustration").scrollIntoViewIfNeeded();
  await snap("acht");
  await proceed(frame);
  await attempt(frame,{num:"n-2",total:"180n-360",bound:"b"});
  assert.match(await frame.locator(".result:visible").innerText(),/Selbstständig gezeigt/);
  await bounds();
}
