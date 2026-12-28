import { drag } from "../../tools/math/drag.js";
import { attempt,proceed,worksheet } from "../../tools/math/worksheet.js";

export default async function(ctx){
  const {frame,assert,snap,bounds,page}=ctx;
  async function check(answer,pattern){
    await attempt(frame,answer);
    assert.match(await frame.locator(".result:visible").innerText(),pattern);
  }
  async function next(name){
    await bounds();await snap(name);
    await proceed(frame);
  }
  await check({gap:6},/unten/);
  await drag(ctx,[575,310],[575,250]);
  await check({gap:4},/gezeigt/);
  await next("parallel");
  await check({angle:90},/rechts/);
  const mark=frame.getByRole("slider",{name:"Ring an der langen Kante"});
  for(let i=0;i<3;i++)await mark.press("ArrowLeft");
  await check({angle:90},/gezeigt/);
  await next("lot");
  await drag(ctx,[530,250],[560,250]);
  await check({radius:"d"},/Halbiere/);
  await drag(ctx,[560,250],[470,250]);
  await check({radius:"r"},/gezeigt/);
  if(ctx.size==="desktop")await page.waitForTimeout(1060);
  await next("zirkel");
  await worksheet(ctx,[{mistake:{disc:["b","c"],edge:"c",rest:3},answer:{disc:["a","b"],edge:"b",rest:1}}]);
}
