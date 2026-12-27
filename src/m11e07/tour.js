import { worksheet,proceed,attempt } from "../../tools/math/worksheet.js";
import { dial } from "../../tools/math/scale.js";
export default async function(ctx){
  const {frame,page,size,assert,snap,bounds}=ctx;
  await worksheet(ctx,[{mistake:{b:"20-x",a:"x(20-x)",max:20},answer:{b:"20-x-x",a:"20x-2x²",max:10}}]);
  await proceed(frame);
  await dial(frame,"Tiefe",20);await snap("grenze");
  await attempt(frame,{d:"20-4x",width:10,area:50});
  assert.match(await frame.locator(".result:visible").innerText(),/negativ/);
  if(size==="phone"){
    const c=frame.locator(".illustration canvas");
    await c.scrollIntoViewIfNeeded();
    const r=await c.boundingBox();
    await page.touchscreen.tap(r.x+r.width/2,r.y+r.height*209/400);
  }else await dial(frame,"Tiefe",10);
  await attempt(frame,{});await bounds();await snap("beet");await proceed(frame);
  await worksheet(ctx,[{mistake:{left:0,right:0,proof:"sample"},answer:{left:0,right:0,proof:"sign"}},
    {mistake:{min:5,w:10,new:50,where:"inside"},answer:{min:6,w:8,new:48,where:"edge"}}]);
}
