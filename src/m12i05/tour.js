import { spaceFrame } from "../../shared/math/models/space-frame.js";
import { attempt,proceed } from "../../tools/math/worksheet.js";
import { place3 } from "../../tools/math/place3.js";
import { dial } from "../../tools/math/scale.js";
import { drag } from "../../tools/math/drag.js";
import { polar,rad } from "../../shared/math/models/geometry.js";

const c=spaceFrame({oblique:true,box:[[0,5],[0,5],[0,4]],view:[72,45,590,299]});
export default async function(ctx){
  const {frame,snap,bounds,assert}=ctx;
  await place3(ctx,c,[1,1,0],{key:"U",fixed:true});
  await place3(ctx,c,[3,3,0],{key:"S",fixed:true});
  await attempt(frame,{t:3});
  await bounds();await snap("strahl");await proceed(frame);
  await attempt(frame,{len:"√2",cos:"1/2",beta:30,alpha:60});
  assert.match(await frame.locator(".workpad:visible").innerText(),/Kosinus ein halb/);
  await attempt(frame,{beta:"60°",alpha:"30°"});
  await proceed(frame);
  const a="α ab der Ebene",b="β ab der Normalen";
  await dial(frame,a,60);await dial(frame,b,30);
  await attempt(frame,{shift:"angles"});
  assert.match(await frame.locator(".result:visible").innerText(),/Summe stimmt/);
  const at=(d,r)=>polar([221,322],r*96,-rad(d));
  await drag(ctx,at(60,1.49),at(30,1.49));
  await drag(ctx,at(60,2.32),at(30,2.32));
  for(const [name,value] of [[a,30],[b,60]]){
    const read=Number(await frame.getByRole("slider",{name}).inputValue());
    assert.ok(Math.abs(value-read)<=1);
    await dial(frame,name,value);
  }
  await attempt(frame,{shift:"angles"});await bounds();
  assert.match(await frame.locator(".result:visible").innerText(),/gezeigt/);
  await frame.locator(".illustration canvas").scrollIntoViewIfNeeded();
  await snap("winkel");
}
