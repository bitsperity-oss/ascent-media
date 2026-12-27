import { attempt,proceed } from "../../tools/math/worksheet.js";
import { dial } from "../../tools/math/scale.js";
export default async function({assert,frame,snap,bounds}){
  const set=async(a,b)=>{await dial(frame,"Ort A",a);await dial(frame,"Ort B",b);};
  await set(50,48);await attempt(frame,{ratio:2});
  assert.match(await frame.locator(".result:visible").innerText(),/vertauscht/);
  await set(48,50);await attempt(frame,{ratio:"50/48"});
  assert.equal(await frame.locator("[data-check=retry]").count(),1);
  await attempt(frame,{ratio:"4/2"});
  await snap("gekuerzt");await proceed(frame);
  await set(48,50);await attempt(frame,{gap:"2",increase:"4,0"});
  assert.equal(await frame.locator("[data-check=retry]").count(),1);
  await attempt(frame,{gap:"50-48",increase:"4,2"});
  await snap("voll");await proceed(frame);
  await attempt(frame,{report:"honest"});
  assert.match(await frame.locator(".result:visible").innerText(),/gezeigt/);
  await bounds();await snap("urteil");
}
