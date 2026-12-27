import { attempt } from "../../tools/math/worksheet.js";
export default async function({assert,frame,snap,bounds}){
  const first=frame.getByRole("slider",{name:"Pfeil 1"}),second=frame.getByRole("slider",{name:"Pfeil 2"});
  const result=frame.locator(".result:visible");
  for(const field of [first,second])await field.press("ArrowRight");
  await attempt(frame,{change:2,distance:1});
  assert.match(await result.innerText(),/gleich lang/);
  await first.press("End");
  for(let i=0;i<4;i++)await second.press("ArrowLeft");
  await attempt(frame,{change:8,distance:-1});
  assert.equal(await frame.locator("[data-check=retry]").count(),2);
  await attempt(frame,{change:"+2",distance:1});
  await frame.locator(".illustration").scrollIntoViewIfNeeded();
  await snap("zurueck");
  await first.press("Home");
  await second.press("Home");
  await bounds();
  for(let i=0;i<4;i++)await first.press("ArrowRight");
  await second.press("End");
  for(let i=0;i<2;i++)await second.press("ArrowLeft");
  await attempt(frame,{change:"-1-(-3)",distance:1});
  assert.match(await result.innerText(),/Mit Hilfe gezeigt/);
  await snap("anders");
}
