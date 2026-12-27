import { argument } from "../../tools/math/argument.js";
import { attempt,proceed } from "../../tools/math/worksheet.js";
export default async function(ctx){
  const {frame,assert,snap}=ctx;
  await attempt(frame,{o:"6k",v:"3k"});
  assert.equal(await frame.locator("[data-check=retry]").count(),2);
  await attempt(frame,{o:"k*k",v:"k^3"});await proceed(frame);
  await argument(ctx,{order:["start","face","volume","pair","factor"],bad:"six",reason:/addiert/,
    free:"Bei k > 0 und beliebigen positiven Kanten a, b, c führt (ka)(kb)=k²ab und ebenso für ac und bc zu O′=2k²(ab+ac+bc)=k²O. Bei (ka)(kb)(kc) steht k dreimal, also V′=k³V."});
  await proceed(frame);
  await attempt(frame,{o:44,v:24});
  await attempt(frame,{o:22,v:6});
  assert.match(await frame.locator(".workpad:visible .result").innerText(),/gezeigt/);
  await snap("halb");
}
