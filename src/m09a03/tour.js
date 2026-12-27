import { attempt,proceed } from "../../tools/math/worksheet.js";
import { argument } from "../../tools/math/argument.js";
import { draw,viewDrawing } from "../../tools/math/board.js";
export default async function(ctx){
  const {frame,assert}=ctx;
  await draw(frame,["median","C"]);await attempt(frame,{projection:"right"});
  assert.match(await frame.locator(".issue").innerText(),/Senkrechte/);
  await frame.getByRole("button",{name:"Schritt zurück"}).click();
  await draw(frame,["foot","C","AB"]);
  await attempt(frame,{projection:"left"});await viewDrawing(ctx,"lot");await proceed(frame);
  await attempt(frame,{left:"c/a",right:"c/b",aa:"cq",bb:"cp"});
  assert.equal(await frame.locator(".workpad:visible [data-check=retry]").count(),4);
  await attempt(frame,{left:"a/c",right:"b/c",aa:"p*c",bb:"c*q"});await viewDrawing(ctx,"verhaeltnis");await proceed(frame);
  await argument(ctx,{order:["split","similar","right","left","sum","result"],bad:"half",reason:/halbieren/,
    free:"Das Lot teilt die Hypotenuse in p und q. Jedes Teildreieck ist dem großen über den rechten und den gemeinsamen Winkel ähnlich. p/a=a/c, q/b=b/c. Deshalb gilt a²+b²=cp+cq=c(p+q)=c²."});
}
