import { attempt,proceed } from "../../tools/math/worksheet.js";
import { dial } from "../../tools/math/scale.js";
import { viewDrawing } from "../../tools/math/board.js";
export default async function(ctx){
  const {frame,assert,bounds}=ctx;
  const issue=frame.locator(".issue:visible");
  await attempt(frame,{});assert.match(await issue.innerText(),/freien Platz/);
  await dial(frame,"Knickzeit",7);await dial(frame,"Vorrat bei B",26);
  await dial(frame,"Vorrat bei C",30);await attempt(frame,{});assert.match(await issue.innerText(),/Pegel/);
  await dial(frame,"Vorrat bei C",26);await attempt(frame,{});
  await viewDrawing(ctx,"vorrat");await proceed(frame);
  await dial(frame,"Knickzeit",7);await dial(frame,"Überlauf bei E",3);
  await attempt(frame,{});assert.match(await issue.innerText(),/einer Minute/);
  await dial(frame,"Überlauf bei E",9);await attempt(frame,{});await viewDrawing(ctx,"ueberlauf");await proceed(frame);
  await attempt(frame,{v:32,s:3,term:"first"});
  assert.equal(await frame.locator(".workpad:visible [data-check=retry]").count(),3);
  await attempt(frame,{v:26,s:6,term:"sum"});
  assert.match(await frame.locator(".result:visible").innerText(),/gezeigt/);
  await viewDrawing(ctx,"bilanz");await bounds();
}
