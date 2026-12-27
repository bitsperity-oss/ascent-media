import { attempt,proceed } from "../../tools/math/worksheet.js";
import { dial } from "../../tools/math/scale.js";
export default async function({assert,frame,snap,bounds,page}){
  await attempt(frame,{low:0,at:2,high:2});
  await page.emulateMedia({reducedMotion:"reduce"});
  await frame.locator(".illustration").scrollIntoViewIfNeeded();
  await snap("ufer");
  await attempt(frame,{at:1});
  await proceed(frame);
  await dial(frame,"Pegel c",-9);
  await attempt(frame,{x:1,why:"square"});
  assert.match(await frame.locator(".workpad:visible").innerText(),/Ufer sind noch getrennt/);
  await dial(frame,"Pegel c",-10);
  await snap("grenze");
  await attempt(frame,{x:1});
  assert.match(await frame.locator(".result:visible").innerText(),/gezeigt/);
  await bounds();
}
