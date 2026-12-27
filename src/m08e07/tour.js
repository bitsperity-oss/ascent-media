import { attempt,proceed } from "../../tools/math/worksheet.js";
export default async function({assert,bounds,frame,snap,size}){
  await attempt(frame,{input:0,image:3,why:"all"});
  assert.match(await frame.locator(".field-note").first().innerText(),/ausgeschlossen/);
  await attempt(frame,{input:"3/2",image:3,why:"part"});
  assert.match(await frame.locator(".field-note").first().innerText(),/tatsächlich/);
  await attempt(frame,{input:"-6/7",image:"4"});
  assert.equal(await frame.locator("[data-check=retry]").count(),1);
  await attempt(frame,size==="phone"?{input:1,image:4}:{image:"-5/2"});
  await frame.locator("canvas").scrollIntoViewIfNeeded();
  await snap("gegenbeispiel");await proceed(frame);
  await attempt(frame,{special:3,top:6,hits:2});
  assert.equal(await frame.locator("[data-check=retry]").count(),3);
  await attempt(frame,{special:"1,5",top:"9/2",hits:1});
  assert.match(await frame.locator(".result:visible").innerText(),/gezeigt/);
  await snap("treffer");await bounds();
}
