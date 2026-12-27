import { drag } from "../../tools/math/drag.js";
import { dial } from "../../tools/math/scale.js";
import { attempt,proceed,worksheet } from "../../tools/math/worksheet.js";
import { interceptFrame } from "../../shared/math/view/intercepts.js";

export default async function(ctx){
  const {assert,frame,bounds,snap}=ctx;
  await attempt(frame,{scale:"a"});
  assert.match(await frame.locator(".result:visible").innerText(),/Prüfe A/);
  const c=interceptFrame().c;
  await drag(ctx,c.project([5,0,0]),c.project([2,0,0]));
  assert.equal(await frame.getByRole("slider",{name:"A auf x"}).inputValue(),"2");
  await drag(ctx,c.project([0,5,0]),c.project([0,3,0]));
  await dial(frame,"C auf z",6);
  await attempt(frame,{scale:"a"});
  await bounds();await snap("dreieck");await proceed(frame);
  await attempt(frame,{xy:"2−2t | 0 | 6t",xz:"2|0|0",yz:"0|3t|6-6t"});
  assert.match(await frame.locator(".workpad:visible").innerText(),/nur ein Punkt/);
  await attempt(frame,{xy:"2t|3-3t|0",xz:"(2-4t|0|12t)",yz:"0|3t|6-6t"});
  await bounds();await frame.locator(".illustration").scrollIntoViewIfNeeded();
  await snap("spuren");await proceed(frame);
  await worksheet(ctx,[{mistake:{X:"0|3|0",part:"side"},answer:{X:"−2|6|0",part:"out"}}]);
}
