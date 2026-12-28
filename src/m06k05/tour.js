import { drag } from "../../tools/math/drag.js";
import { attempt,proceed } from "../../tools/math/worksheet.js";

export default async function(ctx){
  const {frame,assert,bounds,snap}=ctx;
  async function check(values,pattern=/gezeigt/){
    await attempt(frame,values);
    assert.match(await frame.locator(".workpad:visible .result").innerText(),pattern);
  }
  async function next(name){
    await bounds();await snap(name);await proceed(frame);
  }
  await attempt(frame,{red:3,one:20});
  assert.match(await frame.locator(".field[data-check=retry]").innerText(),/Teile die 100/);
  await check({red:3,one:5});await next("fund");
  await check({step:2},/grüne Säule/);
  for(const [x,y] of [[210,99],[403,225],[597,261]])await drag(ctx,[x,189],[x,y]);
  await check({step:2});await next("saeulen");
  await check({whole:100},/Grün/);
  for(const [i,x] of [470,291.5,240.5].entries())await drag(ctx,[342,89+i*100],[x,89+i*100]);
  await check({whole:100});await next("balken");
  await check({length:6},/fünf/);
  await drag(ctx,[508,222],[604,222]);
  await check({length:6});await next("streifen");
  const angles={each:18,yellow:90,red:54};
  await check(angles,/Uhrzeigersinn/);
  await drag(ctx,[217,349],[170,342]);
  const ring=frame.getByRole("slider",{name:"Winkel für Grün"});
  assert.equal(await ring.inputValue(),"11");
  await ring.press("ArrowRight");
  await check(angles);await bounds();await snap("beleg");
}
