import { worksheet,attempt,proceed } from "../../tools/math/worksheet.js";
import { place3 } from "../../tools/math/place3.js";
import { plane } from "../../shared/math/models/plane.js";

export default async function(ctx){
  const {frame,size,page,bounds,snap,assert}=ctx;
  const g=plane([-2,6],[0,11],[80,48,600,297]),c={project:q=>g.point(...q)};
  await attempt(frame,{A:"1|9",B:"5|9",missing:"height"});
  await place3(ctx,c,[-1,9],{key:"A",fixed:true});await place3(ctx,c,[5,9],{key:"B",fixed:true});
  await attempt(frame,{missing:"side"});await bounds();await snap("orte");await proceed(frame);
  const gates=frame.locator(".spot-map button");
  await gates.nth(1).press("Space");
  await attempt(frame,{domain:"x > 2",zero:0,pos:1});
  assert.match(await frame.locator(".result:visible").innerText(),/behält A/);
  const board=frame.locator(".spot-map canvas");
  await board.scrollIntoViewIfNeeded();
  const r=await board.boundingBox(),x=r.x+r.width*181.25/760,y=r.y+r.height*155.3925/400;
  if(size==="phone")await page.touchscreen.tap(x,y);
  else await page.mouse.click(x,y);
  assert.equal(await gates.first().getAttribute("aria-pressed"),"true");
  assert.equal(await gates.last().getAttribute("aria-pressed"),"false");
  await attempt(frame,{domain:"2<=x",zero:1,pos:1});await snap("sperre");await proceed(frame);
  await worksheet(ctx,[{mistake:{back:"2-√y",from:"y>0",to:"x<=2",A:"minus"},
    answer:{back:"sqrt(4y)/2+2",from:"0<=y",to:"x≥2",A:"right"}}]);
}
