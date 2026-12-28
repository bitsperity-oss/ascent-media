import { drag } from "../../tools/math/drag.js";
import { attempt,proceed,worksheet } from "../../tools/math/worksheet.js";

export default async function(ctx){
  const {frame,assert,snap,bounds,page}=ctx;
  async function check(values,re){
    await attempt(frame,values);
    assert.match(await frame.locator(".workpad:visible").innerText(),re);
    await bounds();
  }
  await check({site:"a",zero:"rim"},/Blättern/);
  await check({site:"c",zero:"floor"},/gezeigt/);
  await proceed(frame);
  await check({unit:1},/hoch/);
  await drag(ctx,[655,115],[655,211]);
  await check({unit:10},/gezeigt/);
  if(ctx.size==="desktop")await page.waitForTimeout(2890);
  await snap("eichen");
  await proceed(frame);
  await check({total:30},/bisherige/);
  const mark=frame.getByRole("slider",{name:"Zweite Marke"});
  for(let i=0;i<5;i++)await mark.press("ArrowRight");
  await check({total:80},/gezeigt/);
  await snap("nachfuellen");
  await proceed(frame);
  await worksheet(ctx,[{mistake:{level:4,rain:12},answer:{level:8,rain:3}}]);
}
