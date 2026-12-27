import { worksheet,proceed,attempt } from "../../tools/math/worksheet.js";
import { dial } from "../../tools/math/scale.js";
export default async function(ctx){
  const {frame,assert,snap}=ctx;
  await worksheet(ctx,[{mistake:{r:-1,f:-3,applies:"both"},answer:{r:-1,f:-3,applies:"only"}}]);
  await proceed(frame);
  await attempt(frame,{aValue:-1,bValue:1});
  assert.match(await frame.locator(".result:visible").innerText(),/Skalenabstand/);
  await dial(frame,"Linke Grenze",5);await dial(frame,"Rechte Grenze",6);
  await attempt(frame,{aValue:"-0,375",bValue:"-0,184"});
  assert.match(await frame.locator(".result:visible").innerText(),/Vorzeichen/);
  await dial(frame,"Linke Grenze",6);await dial(frame,"Rechte Grenze",7);
  await attempt(frame,{aValue:"0,6^3+0,6-1",bValue:"43/1000"});await snap("intervall");
  await proceed(frame);
  await worksheet(ctx,[{mistake:{mid:"0,65",image:0,half:"hit"},answer:{mid:"0.65",image:"0,65³+0,65-1",half:"right"}},
    {mistake:{unique:"close"},answer:{unique:"grow"}}]);
}
