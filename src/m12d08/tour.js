import { worksheet,attempt,proceed } from "../../tools/math/worksheet.js";
import { dial } from "../../tools/math/scale.js";
export default async function(ctx){
  const {frame,assert,snap}=ctx;
  await worksheet(ctx,[{mistake:{net:"a+b=2",gross:"a-b=10"},answer:{net:"a=b+2",gross:"2a+2b=20"}}]);
  await proceed(frame);
  await attempt(frame,{add:"2a=12",unique:"both"});
  assert.match(await frame.locator(".result:visible").innerText(),/Differenz stimmt/);
  await dial(frame,"Hinein",6);await dial(frame,"Hinaus",4);
  await attempt(frame,{add:"a=6"});await snap("aufbau");await proceed(frame);
  await worksheet(ctx,[{mistake:{change:2,first:6,second:6,meter:"abs"},answer:{change:6,first:30,second:24,meter:"same"}}]);
}
