import { attempt } from "../../tools/math/worksheet.js";
import { nextCase } from "../../tools/math/next-case.js";
import { drag } from "../../tools/math/drag.js";
import { plane } from "../../shared/math/models/plane.js";

export default nextCase(async ctx=>{
  const {frame,assert,bounds,snap}=ctx;
  const g=plane([-8,8],[0,.24],[87,61,618,171]);
  const result=frame.locator(".result:visible");
  await drag(ctx,[g.x(-3),311],[g.x(-.5),311]);
  await drag(ctx,[g.x(3),366],[g.x(.5),366]);
  await attempt(frame,{point:"0,5",why:"symmetry",display:"single"});
  assert.match(await result.innerText(),/1 mm auseinander/);
  await drag(ctx,[g.x(-.5),311],[g.x(0),311]);
  await drag(ctx,[g.x(.5),366],[g.x(0),366]);
  await attempt(frame,{point:0,why:"width",display:"band"});
  assert.match(await result.innerText(),/gezeigt/);
  await frame.locator(".illustration").scrollIntoViewIfNeeded();
  await bounds();await snap("punkt");
},{mistake:{point:"1/2",low:"1,2",high:"1,6",edge:"both"},
  answer:{point:0,low:"1,3",high:"1,5",edge:"left"}});
