import { attempt } from "../../tools/math/worksheet.js";
import { nextCase } from "../../tools/math/next-case.js";
import { dial } from "../../tools/math/scale.js";
import { drag } from "../../tools/math/drag.js";

export default nextCase(async ctx=>{
  const {frame,size,snap,assert}=ctx;
  await dial(frame,"Höhe bei t = 1",6);
  await attempt(frame,{f:"2",claim:"yes",plan:"line"});
  assert.match(await frame.locator(".result:visible").innerText(),/Maximum/);
  const height=size==="desktop"?3.25:2.5;
  await drag(ctx,[376,262],[376,61+(3.5-height)*251/2.5]);
  await attempt(frame,{f:"3-(t-1)^2",claim:"open",plan:"range"});
  assert.equal(await frame.locator('[data-check="retry"]').count(),1);
  await attempt(frame,{f:size==="desktop"?"13/4-5/4*(t-1)^2":"2+t-t²/2",claim:"open",plan:"range"});
  await snap("gegenbeispiel");
},{mistake:{temp:-1,time:4,cold:"possible"},answer:{temp:"5-3/2*2",time:2,cold:"no"}});
