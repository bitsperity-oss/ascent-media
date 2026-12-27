import { worksheet,attempt,proceed } from "../../tools/math/worksheet.js";
export default async function(ctx){
  const {assert,frame,size,page,snap,bounds}=ctx;
  await worksheet(ctx,[
    {mistake:{inner:"cos(3x+1)",f:"2x*cos(3x+1)"},
     answer:{inner:"cos(1+3*x)*3",f:"x(2sin(3x+1)+3x*cos(3x+1))"}},
    {mistake:{in:"x",g:"(-10x*x)/(x*(1+x²)^2)",domain:"pos"},
     answer:{in:"x+x",g:size==="phone"?"-10*x/(1+x²)^2":"(-5*2x)/(x^4+2x²+1)",domain:"all"}}
  ]);
  await proceed(frame);
  const c=frame.locator(".spot-map canvas");
  async function pick(x,y){
    await c.scrollIntoViewIfNeeded();
    const r=await c.boundingBox(),a=r.x+r.width*x/760,b=r.y+r.height*y/400;
    if(size==="phone")await page.touchscreen.tap(a,b);else await page.mouse.click(a,b);
  }
  await pick(75,120);await pick(349,305);await attempt(frame,{why:"same"});
  assert.match(await frame.locator(".result.issue:visible").innerText(),/Ordne/);
  await pick(75,120);await pick(435,120);
  await attempt(frame,{why:"factor"});await bounds();await snap("marken");
  assert.match(await frame.locator(".result:visible").innerText(),/Mit Hilfe gezeigt/);
}
