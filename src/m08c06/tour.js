import { dial } from "../../tools/math/scale.js";
import { attempt,proceed } from "../../tools/math/worksheet.js";
export default async function({assert,frame,bounds,snap}){
  for(const [t,h] of [[6,4],[8,9],[10,6],[12,2]])await dial(frame,t+" Uhr",h);
  await attempt(frame,{from:"8",change:"7"});
  assert.match(await frame.locator(".issue").innerText(),/10 Uhr/);
  await dial(frame,"10 Uhr",7);await attempt(frame,{from:"8",change:"9-2"});
  await frame.locator(".illustration").scrollIntoViewIfNeeded();
  await snap("profil");await proceed(frame);
  await attempt(frame,{top:9,high:8,bottom:2,low:12,at:9,claim:"measured"});
  assert.equal(await frame.locator("[data-check=retry]").count(),2);
  await attempt(frame,{at:"(9+7)/2",claim:"estimate"});
  assert.match(await frame.locator(".result:visible").innerText(),/gezeigt/);
  await bounds();await snap("beleg");
}
