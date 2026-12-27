import { attempt,proceed } from "../../tools/math/worksheet.js";
import { viewDrawing } from "../../tools/math/board.js";
export default async function(ctx){
  const {frame,assert,snap,bounds}=ctx;
  const pick=(a,b)=>frame.locator('[data-cell="'+a+','+b+'"]').click();
  await pick(6,6);await attempt(frame,{double:"one"});
  assert.match(await frame.locator(".result:visible").innerText(),/Eckfeld/);
  await pick(6,6);
  for(let i=1;i<=5;i++){await pick(i,6);await pick(6,i);}
  await attempt(frame,{double:"two"});await snap("raster");await proceed(frame);
  await attempt(frame,{red:"5/36",blue:"5/36",one:"11/36"});
  await attempt(frame,{one:"10/36"});
  await viewDrawing(ctx,"pfade");
  await proceed(frame);
  await attempt(frame,{none:"5/6",some:"1/6",diff:0});
  assert.equal(await frame.locator("[data-check=retry]").count(),3);
  await attempt(frame,{none:"25/36",some:"1-25/36",diff:"1/36"});
  assert.match(await frame.locator(".result:visible").innerText(),/gezeigt/);
  await bounds();await viewDrawing(ctx,"gegen");
}
