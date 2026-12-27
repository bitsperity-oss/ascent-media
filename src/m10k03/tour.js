import { attempt,proceed,worksheet } from "../../tools/math/worksheet.js";
import { dial } from "../../tools/math/scale.js";
export default async function(ctx){
  const {assert,frame,snap,bounds}=ctx;
  await attempt(frame,{stop:"side"});
  assert.match(await frame.locator(".result:visible").innerText(),/t = 0/);
  for(const [k,v] of Object.entries({A:0,B:6,C:6,D:0}))await dial(frame,"Ort "+k,v);
  await attempt(frame,{stop:"wait"});await snap("verlauf");await bounds();await proceed(frame);
  await worksheet(ctx,[{mistake:{v0:2,v1:6,v2:2},answer:{v0:"6/3",v1:0,v2:"(0-6)/(8-5)"}}]);
}
