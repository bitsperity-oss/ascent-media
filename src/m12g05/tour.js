import { spaceFrame } from "../../shared/math/models/space-frame.js";
import { place3 } from "../../tools/math/place3.js";
import { worksheet,attempt,proceed } from "../../tools/math/worksheet.js";

const c=spaceFrame({yaw:.65,pitch:.56,box:[[0,2],[0,2],[0,2]],view:[89,48,582,298]});
const d=spaceFrame({box:[[0,2],[-4,1],[-1,2]],yaw:.98,pitch:.30,view:[55,42,650,319]});
export default async function(ctx){
  const {frame,snap,bounds,assert}=ctx;
  await place3(ctx,c,[2,1,0],{key:"U"});
  await place3(ctx,c,[1,0,2],{key:"V"});
  await attempt(frame,{edge:"−1|−1|2"});
  assert.match(await frame.locator(".result:visible").innerText(),/gezeigt/);
  await bounds();await snap("segel");await proceed(frame);
  await attempt(frame,{n:"-2|4|1",length:21});
  assert.match(await frame.locator(".workpad:visible").innerText(),/Gegenrichtung/);
  await place3(ctx,d,[2,-4,-1]);
  await attempt(frame,{length:21});await bounds();await snap("normale");await proceed(frame);
  await worksheet(ctx,[{mistake:{u:0,v:4,direction:"yes"},answer:{u:0,v:0,direction:"no"}}]);
}
