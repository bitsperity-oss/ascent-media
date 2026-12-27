import { attempt,proceed } from "../../tools/math/worksheet.js";
import { dial } from "../../tools/math/scale.js";
export default async function({assert,frame,bounds,snap}){
  await attempt(frame,{closing:1,when:5,each:10});
  assert.equal(await frame.locator("[data-check=retry]").count(),1);
  await attempt(frame,{closing:"2+1"});await proceed(frame);
  await dial(frame,"A · von",0);
  await attempt(frame,{left:"yes",right:"yes",probe:"tie"});
  assert.match(await frame.locator(".issue").innerText(),/schneiden/);
  await dial(frame,"B · bis",5);await attempt(frame,{probe:"more"});
  assert.equal(await frame.locator("[data-check=retry]").count(),1);
  await attempt(frame,{right:"no"});
  assert.match(await frame.locator(".result:visible").innerText(),/gezeigt/);
  await frame.locator(".illustration").scrollIntoViewIfNeeded();
  await snap("intervall");await bounds();
}
