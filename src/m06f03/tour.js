import { drag } from "../../tools/math/drag.js";
import { worksheet,attempt,proceed } from "../../tools/math/worksheet.js";

export default async function(ctx){
  const {frame,assert,snap,bounds}=ctx;
  await attempt(frame,{distance:"-3/2"});
  assert.match(await frame.locator(".result:visible").innerText(),/andere Seite/);
  await drag(ctx,[380,219],[620,219]);
  const opposite=frame.getByRole("slider",{name:"Gegenzahl"});
  assert.equal(await opposite.inputValue(),"6");
  await attempt(frame,{distance:"-3/2"});
  assert.equal(await frame.locator("[data-check=retry]").count(),1);
  await attempt(frame,{distance:"3/2"});
  await bounds();await snap("spiegel");
  await proceed(frame);
  const mark=frame.getByRole("slider",{name:"Betrag"});
  await mark.press("Home");
  await attempt(frame,{opposite:"0,75"});
  assert.match(await frame.locator(".result:visible").innerText(),/rechts/);
  await mark.press("End");
  for(let i=0;i<5;i++)await mark.press("ArrowLeft");
  assert.equal(await mark.inputValue(),"3");
  await attempt(frame,{opposite:"−3/4"});
  await bounds();await snap("abstand");
  await proceed(frame);
  await worksheet(ctx,[
    {mistake:{smaller:"b",bigger:"b",gap:"-0,05"},answer:{smaller:"a",bigger:"a",gap:"1/20"}},
    {mistake:{origin:1,pair:"two"},answer:{origin:0,pair:"one"}}
  ]);
}
