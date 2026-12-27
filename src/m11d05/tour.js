import { attempt,proceed,worksheet } from "../../tools/math/worksheet.js";
import { dial } from "../../tools/math/scale.js";
export default async function(ctx){
  const {frame,size,page,bounds,assert,snap}=ctx;
  async function draw(name,values){
    for(const [i,t] of ["0","π/2","π","3π/2"].entries())await dial(frame,name+" bei "+t,values[i]);
  }
  await attempt(frame,{shape:"cos"});
  assert.match(await frame.locator(".result:visible").innerText(),/Anfang/);
  if(size==="phone"){
    const c=frame.locator(".illustration canvas");
    await c.scrollIntoViewIfNeeded();
    const b=await c.boundingBox();
    await page.touchscreen.tap(b.x+b.width*688/760,b.y+b.height*(59+267*1.4/4.8)/400);
    assert.equal(await frame.getByRole("slider",{name:"Steigung bei 0",exact:true}).inputValue(),"1");
    await dial(frame,"Steigung bei π",-1);
  }else await draw("Steigung",[1,0,-1,0]);
  await attempt(frame,{shape:"cos"});await bounds();await snap("steigung");await proceed(frame);
  await draw("A",[1,2,1,0]);
  const fix=()=>frame.getByRole("button",{name:"A festhalten"}).click();
  await fix();
  await draw("B",[1,2,1,0]);await attempt(frame,{move:"slide"});
  assert.match(await frame.locator(".result:visible").innerText(),/übereinander/);
  await frame.getByRole("button",{name:"A überarbeiten"}).click();
  await fix();
  assert.equal(await frame.getByRole("slider",{name:"B bei 0",exact:true}).inputValue(),"0");
  await draw("B",size==="phone"?[-2,-1,-2,-3]:[-1,0,-1,-2]);
  await attempt(frame,{move:"slide"});await bounds();await snap("zwei");await proceed(frame);
  await worksheet(ctx,[{mistake:{c:.5,next:-1},answer:{c:"-3/2",next:"-2,5"}}]);
}
