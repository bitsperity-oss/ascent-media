import { worksheet,attempt,proceed } from "../../tools/math/worksheet.js";
export default async function(ctx){
  const {frame,size,page,assert,snap}=ctx;
  await worksheet(ctx,[{mistake:{area:"x(24-x)",depth:8,width:8,max:64},answer:{area:"24x-2x²",depth:6,width:12,max:72}}]);
  await proceed(frame);
  await attempt(frame,{s:"4|8",rate:"2-x",test:"only"});
  const canvas=frame.locator(".coord-plane");
  await canvas.scrollIntoViewIfNeeded();
  const r=await canvas.boundingBox();
  const at=[r.x+r.width*378.5/760,r.y+r.height*(49+295/3)/400];
  if(size==="phone")await page.touchscreen.tap(...at);else await page.mouse.click(...at);
  assert.equal(await frame.locator('.workpad:visible [name$="-s"]').inputValue(),"4 | 4");
  await snap("scheitel");await attempt(frame,{rate:"(8-2x)/4",test:"whole"});await proceed(frame);
  await worksheet(ctx,[{mistake:{a:"288t-288t²",h:"16t(1-t)",part:3},answer:{a:"4t-4t²",h:"4t(1-t)",part:"3/4"}}]);
}
