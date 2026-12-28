import { attempt,proceed,worksheet } from "../../tools/math/worksheet.js";

export default async function(ctx){
  const {frame,assert,bounds,snap,size}=ctx;
  async function check(values){
    await attempt(frame,values);
    assert.match(await frame.locator(".result:visible").innerText(),/gezeigt/);
    await bounds();
  }
  await attempt(frame,{turn:"a",scale:3});
  await check({turn:"b",scale:2});await proceed(frame);
  const c=frame.locator(".coord-plane:visible");
  const mark=async(x,y)=>{
    const b=await c.boundingBox(),s=Math.min(b.width/760,b.height/400);
    const position={x:b.width/2+x*s*19,y:b.height/2-(5+y*19)*s};
    if(size==="phone")await c.tap({position});else await c.click({position});
  };
  await mark(-8,4);await mark(6,4);await mark(6,-6);
  await check({});await snap("steine");await proceed(frame);
  await frame.getByRole("button",{name:"W mit Lupe setzen"}).click();
  for(let i=0;i<4;i++)await frame.getByRole("button",{name:"Nach rechts",exact:true}).click();
  await snap("lupe");
  await frame.getByRole("button",{name:"Setzen",exact:true}).click();
  await check({Q:"(0 | −6)",zero:"x"});
  await snap("nullen");await proceed(frame);
  await worksheet(ctx,[{mistake:{D:"-6 | -8",distance:5},answer:{D:"−8 | −6",distance:10}}]);
}
