import { attempt,worksheet,proceed } from "../../tools/math/worksheet.js";
export default async function(ctx){
  const {frame,size,assert,snap}=ctx;
  await attempt(frame,{c:"1/3",d:"2/3",e:"2/3",trial:"yes"});
  assert.ok(await frame.locator("[data-check=retry]").count()>=2);
  await attempt(frame,size==="desktop"?{c:"1/3",d:"4/3",e:"2/3",trial:"no"}:{c:-1,d:0,e:2,trial:"no"});
  await snap("eigen");await proceed(frame);
  await worksheet(ctx,[{mistake:{minus:0,plus:0,why:"zero"},answer:{minus:-1,plus:1,why:"both"}}]);
}
