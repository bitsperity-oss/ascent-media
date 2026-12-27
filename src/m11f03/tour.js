import { worksheet,attempt,proceed } from "../../tools/math/worksheet.js";
import { dial } from "../../tools/math/scale.js";
import { spaceFrame } from "../../shared/math/models/space-frame.js";
const c=spaceFrame({oblique:true,box:[[0,6],[0,5],[0,4]],view:[80,49,600,300]});
export default async function(ctx){
  const {frame,size,page,bounds,snap,assert}=ctx;
  async function place(q){
    await dial(frame,"Zeichenhöhe",q[2]);
    const canvas=frame.locator(".coord-plane");
    await canvas.scrollIntoViewIfNeeded();
    const [x,y]=c.project(q),r=await canvas.boundingBox();
    if(size==="phone")await page.touchscreen.tap(r.x+r.width*x/760,r.y+r.height*y/400);
    else await canvas.click({position:{x:r.width*x/760,y:r.height*y/400}});
  }
  await place([1,2,1]);await attempt(frame,{role:"same"});
  assert.match(await frame.locator(".result:visible").innerText(),/gezeigt/);
  await bounds();await snap("startort");await proceed(frame);
  await place([5,2,3]);await frame.getByRole("button",{name:"M",exact:true}).click();
  await place([3,2,2]);await attempt(frame,{step:"(2|0|1)"});
  assert.match(await frame.locator(".result:visible").innerText(),/gezeigt/);
  await bounds();await snap("mitte");await proceed(frame);
  await worksheet(ctx,[{mistake:{floor:"3|2",back:"3|2",side:"3|2"},answer:{floor:"3|2",back:"3|2",side:"2|2"}}]);
}
