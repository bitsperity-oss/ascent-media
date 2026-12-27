import { worksheet,attempt,proceed } from "../../tools/math/worksheet.js";
import { dial } from "../../tools/math/scale.js";
export default async function(ctx){
  const {frame,snap,assert}=ctx;
  await attempt(frame,{same:6,first:1,a:6,b:6});
  assert.equal(await frame.locator("[data-check=retry]").count(),3);
  await attempt(frame,{same:6,first:2,a:8,b:9});await snap("prognose");await proceed(frame);
  await dial(frame,"Messlinie",80);await attempt(frame,{match:"a"});
  assert.match(await frame.locator(".workpad:visible .result").innerText(),/Spitze/);
  await dial(frame,"Messlinie",85);await attempt(frame,{match:"both"});await snap("messung");await proceed(frame);
  await worksheet(ctx,[{mistake:{nextA:10,nextB:"13,5",space:"3,5",claim:"always"},answer:{nextA:10,nextB:"13,5",space:"2,5",claim:"b"}}]);
}
