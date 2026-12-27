import { dial } from "../../tools/math/scale.js";
import { attempt,proceed,worksheet } from "../../tools/math/worksheet.js";
export default async function(ctx){
  const {frame,size,snap,assert,bounds}=ctx;
  await attempt(frame,{cycles:1,sign:"x"});
  assert.match(await frame.locator(".result:visible").innerText(),/Mitte/);
  const set=async list=>{for(const [name,value] of list)await dial(frame,name,value);};
  const phone=size==="phone";
  await set([["Faktor a",phone?2:-2],["Faktor b",3],["Höhe d",1]]);
  await attempt(frame,{cycles:3,sign:"mid"});
  assert.match(await frame.locator(".result:visible").innerText(),/Lage/);
  await set([["Versatz h",phone?-1:1]]);
  await attempt(frame,{});await bounds();await proceed(frame);
  await set([["Mitte",1],["Amplitude",2],["Periode",8],["Querung",6]]);
  await attempt(frame,{});
  assert.match(await frame.locator(".result:visible").innerText(),/oben/);
  await set([["Querung",2]]);
  await attempt(frame,{});await frame.locator(".illustration canvas").scrollIntoViewIfNeeded();
  await bounds();await snap("markiert");await proceed(frame);
  await worksheet(ctx,[{mistake:{half:"2pi/3",x:"5pi/6"},answer:{half:"pi/3",x:"π/2"}}]);
}
