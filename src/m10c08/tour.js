import { dial } from "../../tools/math/scale.js";
import { attempt,worksheet,proceed } from "../../tools/math/worksheet.js";
export default async function(ctx){
  const {assert,frame,size,snap}=ctx;
  await worksheet(ctx,[{mistake:{middle:2,amp:4,speed:"2π"},answer:{middle:3,amp:2,speed:"2*pi/12"}}]);
  await proceed(frame);
  const mobile=size==="phone";
  await dial(frame,"Faktor a",mobile?-2:2);
  await dial(frame,"b in rad/h",2);
  await dial(frame,"Mitte d",3);
  await attempt(frame,{direction:"top"});
  assert.match(await frame.locator(".result:visible").innerText(),/Lage/);
  await dial(frame,"Versatz h",mobile?6:0);
  await attempt(frame,{direction:"up"});
  await frame.locator(".illustration canvas").scrollIntoViewIfNeeded();
  await snap("angepasst");await proceed(frame);
  await worksheet(ctx,[
    {mistake:{inside:"π/2",water:5,next:21},answer:{inside:"9pi/6",water:1,next:15}},
    {mistake:{first:3,second:7},answer:{first:1,second:5}}
  ]);
}
