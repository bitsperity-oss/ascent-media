import { dial } from "../../tools/math/scale.js";
import { attempt,proceed } from "../../tools/math/worksheet.js";
export default async function({assert,bounds,frame,snap,size,page}){
  await attempt(frame,{why:"neg"});
  assert.match(await frame.locator(".issue").innerText(),/senkrechte/);
  await dial(frame,"Senkrechte x =",2);await attempt(frame,{why:"den"});
  assert.match(await frame.locator(".issue").innerText(),/große/);
  await dial(frame,"Waagerechte y =",1);await attempt(frame,{why:"den"});
  await proceed(frame);
  const pts=size==="phone"?[0,-2,5,3]:[1,-5,3,7];
  const keys=["A · x","A · y","B · x","B · y"];
  await attempt(frame,{height:"never"});
  assert.match(await frame.locator(".issue").innerText(),/Punkt A/);
  for(const [i,n] of pts.entries())await dial(frame,keys[i],n);
  await attempt(frame,{height:"start"});
  assert.equal(await frame.locator("[data-check=retry]").count(),1);
  await page.emulateMedia({reducedMotion:"reduce"});
  await attempt(frame,{height:"never"});
  assert.match(await frame.locator(".result:visible").innerText(),/gezeigt/);
  await frame.locator("canvas").scrollIntoViewIfNeeded();
  await snap("graph");await bounds();
}
