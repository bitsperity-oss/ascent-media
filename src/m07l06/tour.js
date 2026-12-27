import { attempt,proceed } from "../../tools/math/worksheet.js";
import { dial } from "../../tools/math/scale.js";
export default async function({assert,frame,bounds,snap}){
  await attempt(frame,{inlet:"18",stock:"(24+3)*0,75",yes:"yes"});
  assert.ok(await frame.locator("[data-check=retry]").count());
  await attempt(frame,{stock:"3+18"});await proceed(frame);
  await bounds();await snap("messung");
  await dial(frame,"Wahre Regenhöhe",57);
  await attempt(frame,{less:"20,1",direction:"low"});
  assert.match(await frame.locator(".issue").innerText(),/mindestens/);
  await dial(frame,"Wahre Regenhöhe",56);
  await attempt(frame,{less:"19,5",direction:"high"});
  assert.ok(await frame.locator("[data-check=retry]").count());
  await attempt(frame,{less:"3+5,6*3"});
  assert.match(await frame.locator(".result:visible").innerText(),/gezeigt/);
  await dial(frame,"Wahre Regenhöhe",55);
  await attempt(frame,{less:"39/2"});
  await bounds();await snap("beleg");
  assert.match(await frame.locator(".result:visible").innerText(),/gezeigt/);
}
