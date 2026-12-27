import { attempt,proceed } from "../../tools/math/worksheet.js";
import { dial } from "../../tools/math/scale.js";
import { drag } from "../../tools/math/drag.js";
export default async function(ctx){
  const {assert,frame,snap,bounds}=ctx;
  await attempt(frame,{formula:"2-x"});
  assert.match(await frame.locator(".result:visible").innerText(),/Ausgangspunkt/);
  await dial(frame,"Höhe bei 0",0);await dial(frame,"Höhe bei 4",0);
  await drag(ctx,[228,163],[228,133]);
  await attempt(frame,{formula:"x*(4-x)/2"});await snap("aufbau");await proceed(frame);
  await attempt(frame,{s:"1|2",why:"top"});
  await drag(ctx,[228,133],[370,103]);
  await attempt(frame,{s:"2|2",why:"sign"});await snap("hoch");await proceed(frame);
  await dial(frame,"Höhe bei 1",2);await dial(frame,"Höhe bei 3",-2);
  await attempt(frame,{shift:"fixed"});
  assert.match(await frame.locator(".result:visible").innerText(),/gezeigt/);
  await snap("zurueck");await bounds();
}
