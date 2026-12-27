import { attempt,proceed } from "../../tools/math/worksheet.js";
import { dial } from "../../tools/math/scale.js";
import { viewDrawing } from "../../tools/math/board.js";
export default async function(ctx){
  const {frame,assert,bounds}=ctx;
  await attempt(frame,{c:13,h2:36});
  assert.match(await frame.locator(".issue").innerText(),/9 cm²/);
  await dial(frame,"Höhe CD",6);await attempt(frame,{});
  await viewDrawing(ctx,"riss");await proceed(frame);
  await attempt(frame,{a2:52,a:"sqrt(52)",b2:117,b:"3√13"});
  assert.match(await frame.locator("[data-check=retry]").innerText(),/Wert stimmt/);
  await attempt(frame,{a:"2*sqrt(13)"});await viewDrawing(ctx,"katheten");await proceed(frame);
  await attempt(frame,{sum:169,area:78,probe:"wrong"});
  assert.equal(await frame.locator(".workpad:visible [data-check=retry]").count(),2);
  await attempt(frame,{sum:"52+117",area:"13*6/2",probe:"correct"});
  assert.match(await frame.locator(".result:visible").innerText(),/gezeigt/);
  await viewDrawing(ctx,"probe");await bounds();
}
