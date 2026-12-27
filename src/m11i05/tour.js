import { attempt,proceed,worksheet } from "../../tools/math/worksheet.js";
import { dial } from "../../tools/math/scale.js";
export default async function(ctx){
  const {frame,assert,snap,bounds}=ctx;
  for(const k of [3,1,2]){
    await dial(frame,"Grenze k",k);await attempt(frame,{side:"all"});
    assert.match(await frame.locator(".result:visible").innerText(),k===3?/weniger/:k===1?/größere/:/gezeigt/);
  }
  await snap("wahl");await bounds();await proceed(frame);
  await worksheet(ctx,[{mistake:{two:".322",three:".624",next:"max"},answer:{two:"0,624",three:"0,322",next:"nested"}},
    {mistake:{one:"0,54",k:"1"},answer:{one:"1-0,73^2",k:0}}]);
}
