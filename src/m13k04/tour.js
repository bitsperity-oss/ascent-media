import { worksheet,attempt,proceed,selfCheck } from "../../tools/math/worksheet.js";
import { dial } from "../../tools/math/scale.js";
import { drag } from "../../tools/math/drag.js";
export default async function(ctx){
  const {frame,snap,bounds,assert}=ctx;
  await attempt(frame,{s:"2",g:"2t"});
  assert.equal(await frame.locator('[data-check="retry"]').count(),2);
  await attempt(frame,{s:"(2-2)/2",g:"2+0t"});
  await selfCheck(frame);await snap("gerade");await proceed(frame);
  await dial(frame,"Höhe bei 0",8);
  await dial(frame,"Höhe bei 2",8);
  await attempt(frame,{peak:"1",f:"3+(t-1)^2"});
  assert.match(await frame.locator(".result:visible").innerText(),/Symmetrieachse/);
  await drag(ctx,[378,239],[378,111]);
  await attempt(frame,{peak:"1",f:"2+2t-t²"});
  await bounds();await snap("bogen");await proceed(frame);
  await worksheet(ctx,[{mistake:{left:"4",right:"2",bound:"seen"},answer:{left:"3-(-1)^2",right:2,bound:"square"}},
    {mistake:{hour:1,gap:3,reject:"close"},answer:{hour:9,gap:"3-2",reject:"none"}}]);
}
