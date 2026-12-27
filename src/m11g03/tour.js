import { worksheet,attempt,proceed } from "../../tools/math/worksheet.js";
import { dial } from "../../tools/math/scale.js";
import { spaceFrame } from "../../shared/math/models/space-frame.js";
const c=spaceFrame({box:[[-3,2],[-2,3],[-1,4]],pitch:.6,yaw:3.72,view:[40,45,680,316]});
export default async function(ctx){
  const {frame,size,page,bounds,snap,assert}=ctx;
  await worksheet(ctx,[{mistake:{t0:1,t1:2,t2:3},answer:{t0:-1,t1:-2,t2:-3}}]);
  await proceed(frame);
  async function place([x,y]){
    const canvas=frame.locator(".illustration canvas");
    await canvas.scrollIntoViewIfNeeded();
    const r=await canvas.boundingBox();
    if(size==="phone")await page.touchscreen.tap(r.x+r.width*x/760,r.y+r.height*y/400);
    else await canvas.click({position:{x:r.width*x/760,y:r.height*y/400}});
  }
  for(const [i,n] of ["X","Y","Z"].entries()){
    await frame.getByRole("button",{name:n,exact:true}).click();
    await place(c.project([-i,1-i,2-i]));
  }
  await attempt(frame,{});
  assert.match(await frame.locator(".result:visible").innerText(),/gezeigt/);
  await bounds();await snap("spuren");await proceed(frame);
  await place([78+600*2/5,333]);
  assert.equal(await frame.getByRole("slider",{name:"Beginn"}).inputValue(),"-2");
  const section=spaceFrame({box:c.box,pitch:.31,yaw:.75,view:[100,19,545,242]});
  await place(section.project([1,2,3]));
  assert.equal(await frame.getByRole("slider",{name:"Ende"}).inputValue(),"0");
  await dial(frame,"Ende",1);
  await dial(frame,"Ende",0);
  await attempt(frame,{end:"1|2|3"});
  assert.match(await frame.locator(".result:visible").innerText(),/gezeigt/);
  await bounds();await snap("strecke");await proceed(frame);
  await worksheet(ctx,[{mistake:{case:"one"},answer:{case:"all"}}]);
}
