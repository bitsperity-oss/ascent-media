import { drag } from "../../tools/math/drag.js";
import { worksheet,attempt,proceed } from "../../tools/math/worksheet.js";

export default async function(ctx){
  const {frame,assert,snap,bounds}=ctx;
  await attempt(frame,{unit:2000,distance:11000});
  assert.match(await frame.locator(".result:visible").innerText(),/Waldtor/);
  const mark=()=>frame.getByRole("slider",{name:"Planlineal"});
  await drag(ctx,[180,213],[540,213]);
  assert.equal(await mark().inputValue(),"11");
  await attempt(frame,{unit:20,distance:100});
  assert.equal(await frame.locator("[data-check=retry]").count(),1);
  await attempt(frame,{unit:20,distance:110});
  await bounds();await snap("wald");await proceed(frame);
  await mark().press("Home");
  await attempt(frame,{paper:60,rest:90});
  for(let i=0;i<6;i++)await mark().press("ArrowRight");
  await attempt(frame,{paper:3,rest:50});
  await bounds();await snap("steg");await proceed(frame);
  await worksheet(ctx,[
    {mistake:{real:1400,format:"a",length:14},answer:{real:14000,format:"b",length:7}},
    {mistake:{factor:4000,bar:"no"},answer:{factor:1000,bar:"yes"}}
  ]);
}
