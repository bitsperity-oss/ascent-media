import { attempt,proceed } from "../../tools/math/worksheet.js";
import { dial } from "../../tools/math/scale.js";
import { viewDrawing } from "../../tools/math/board.js";
export default async function(ctx){
  const {frame,assert,bounds,size}=ctx;
  await attempt(frame,{other:"24-x",left:"no",right:"no"});
  assert.match(await frame.locator(".issue").innerText(),/Breite x/);
  await dial(frame,"Kleinste Breite",2);await dial(frame,"Größte Breite",10);
  await attempt(frame,{other:"12-x",left:"yes",right:"yes"});
  await viewDrawing(ctx,"grenzen");await proceed(frame);
  await dial(frame,"Breite x",12);await attempt(frame,{area:36,why:"plot"});
  assert.equal(await frame.locator(".workpad:visible [data-check=retry]").count(),1);
  await attempt(frame,{why:"square"});await viewDrawing(ctx,"maximum");await proceed(frame);
  await dial(frame,"Breite x",size==="phone"?4:20);
  await attempt(frame,{all:"2",min:0,why:"zero"});
  assert.equal(await frame.locator(".workpad:visible [data-check=retry]").count(),3);
  await attempt(frame,{all:"10;2",min:20,why:"distance"});
  assert.match(await frame.locator(".result:visible").innerText(),/gezeigt/);
  await viewDrawing(ctx,"minimum");await bounds();
}
