import { attempt,worksheet,proceed } from "../../tools/math/worksheet.js";
import { dial } from "../../tools/math/scale.js";
export default async function(ctx){
  const {assert,frame,size,page,snap}=ctx;
  const answers={left:4,right:"a+a+1",a:"3/2",at:"right"};
  await attempt(frame,answers);
  assert.match(await frame.locator(".result:visible").innerText(),/Gerade noch/);
  if(size==="phone"){
    const canvas=frame.locator(".illustration canvas");
    await canvas.scrollIntoViewIfNeeded();
    const r=await canvas.boundingBox();
    await page.mouse.click(r.x+422*r.width/760,r.y+(44+268*4/9)*r.height/400);
  }else await dial(frame,"Steigung a",15);
  assert.equal(await frame.getByRole("slider").inputValue(),"15");
  await attempt(frame,answers);
  await snap("naht");
  await dial(frame,"Steigung a",16);
  assert.equal(await frame.locator(".result:visible").count(),0);
  await dial(frame,"Steigung a",15);
  await attempt(frame,answers);await proceed(frame);
  await worksheet(ctx,[{mistake:{l:4,r:4,sense:"break"},answer:{l:"(4-1,9²)/0,1",r:"1,5",sense:"same"}}]);
}
