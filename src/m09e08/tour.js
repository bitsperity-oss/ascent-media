import { attempt,proceed } from "../../tools/math/worksheet.js";
import { viewDrawing } from "../../tools/math/board.js";
import { dial } from "../../tools/math/scale.js";
export default async function(ctx){
  const {frame,assert,bounds}=ctx;
  await dial(frame,"Steigung m",41);
  await attempt(frame,{mirror:"one"});
  assert.match(await frame.locator(".result:visible").innerText(),/zwei Schnittpunkte/);
  await dial(frame,"Steigung m",40);
  await attempt(frame,{mirror:"one"});
  await viewDrawing(ctx,"tangente");await proceed(frame);
  await attempt(frame,{D:"-m²-16",rule:"positive",ms:"4"});
  assert.equal(await frame.locator(".workpad:visible [data-check=retry]").count(),3);
  await attempt(frame,{D:"(-m)^2-4*4",rule:"zero",ms:"4;-4"});
  await proceed(frame);
  await attempt(frame,{l:"-2|-4",r:"2|4",k:"same"});
  await attempt(frame,{l:"-2|4",k:"root"});
  assert.match(await frame.locator(".result:visible").innerText(),/gezeigt/);
  await viewDrawing(ctx,"beide");await bounds();
}
