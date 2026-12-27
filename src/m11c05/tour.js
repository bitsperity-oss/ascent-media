import { attempt,worksheet,proceed } from "../../tools/math/worksheet.js";
export default async function(ctx){
  const {frame,page,size,assert,snap}=ctx;
  await attempt(frame,{t:"4|2",n:"6|4",mt:.25,mn:-4});
  assert.match(await frame.locator(".workpad:visible").innerText(),/verschiedenen Punkt/);
  if(size==="phone"){
    const input=frame.locator(".illustration canvas");
    const pick=async (name,x,y)=>{
      await frame.getByRole("button",{name,exact:true}).click();
      await input.scrollIntoViewIfNeeded();
      const r=await input.boundingBox();
      await page.touchscreen.tap(r.x+r.width*(380+(x-4)*37.5)/760,r.y+r.height*(197+(2-y)*37.5)/400);
    };
    await pick("T",8,3);await pick("N",4.5,0);
    await attempt(frame,{});
  }else await attempt(frame,{t:"2|3/2",n:"13/4|5",mt:"1/4",mn:-4});
  assert.match(await frame.locator(".result:visible").innerText(),/gezeigt/);
  await snap("geraden");await proceed(frame);
  await worksheet(ctx,[{mistake:{tangent:"y=x/4+2",normal:"y=-4x+2",alpha:25},
    answer:{tangent:"4y-x=4",normal:"y-2=-4*(x-4)",alpha:size==="phone"?"14,0":"atan(1/4)"}}]);
}
