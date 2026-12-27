import { worksheet,attempt,proceed } from "../../tools/math/worksheet.js";
import { dial } from "../../tools/math/scale.js";
import { drag } from "../../tools/math/drag.js";
export default async function(ctx){
  const {frame,snap,bounds,assert}=ctx;
  await attempt(frame,{zero:-1,r:0,claim:"fixed"});
  assert.match(await frame.locator(".result:visible").innerText(),/Nenner/);
  await drag(ctx,[393,33],[299,33]);await dial(frame,"Waagerechte",2);
  await attempt(frame,{zero:"4/2",r:"-4-2",claim:"pole"});
  await frame.locator(".illustration canvas").scrollIntoViewIfNeeded();
  await bounds();await snap("verlauf");await proceed(frame);
  await worksheet(ctx,[{mistake:{l:-598,r:602,lim:"fall",two:"rule"},answer:{l:"2+6/0,01",r:-598,lim:"rise",two:"never"}},
    {mistake:{case:"pole",fill:0,count:1},answer:{case:"hole",fill:2,count:0}}]);
  await ctx.page.emulateMedia({reducedMotion:"reduce"});
  await frame.locator(".illustration canvas").scrollIntoViewIfNeeded();await snap("luecke");
}
