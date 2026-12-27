import { attempt,proceed } from "../../tools/math/worksheet.js";
import { dial } from "../../tools/math/scale.js";
export default async function({assert,bounds,frame,snap,page}){
  await attempt(frame,{coef:0,total:6});
  assert.match(await frame.locator(".issue").innerText(),/x verschwunden/);
  await dial(frame,"Faktor für II",2);
  await attempt(frame,{coef:3,total:9});
  assert.match(await frame.locator(".issue").innerText(),/Links bleibt/);
  await dial(frame,"Faktor für II",1);
  await attempt(frame,{coef:2,total:6});
  assert.equal(await frame.locator("[data-check=retry]").count(),1);
  await page.emulateMedia({reducedMotion:"reduce"});
  await attempt(frame,{total:"7+1"});
  await frame.locator("canvas").scrollIntoViewIfNeeded();
  await snap("summe");await proceed(frame);
  await attempt(frame,{x:4,y:3,enough:"both"});
  assert.equal(await frame.locator("[data-check=retry]").count(),1);
  await attempt(frame,{enough:"only"});
  assert.match(await frame.locator(".result:visible").innerText(),/gezeigt/);
  await bounds();await snap("beleg");
}
