import { worksheet,attempt,proceed } from "../../tools/math/worksheet.js";
import { dial } from "../../tools/math/scale.js";
import { drag } from "../../tools/math/drag.js";
export default async function(ctx){
  const {frame,assert,snap,bounds}=ctx;
  await attempt(frame,{why:"zero"});
  assert.match(await frame.locator(".result:visible").innerText(),/oberhalb/);
  await drag(ctx,[259,139],[436,217]);
  await attempt(frame,{why:"flip"});await snap("geteilt");await proceed(frame);
  const fields=frame.locator(".ledger input");
  await fields.first().fill("3*6/2");await fields.last().fill("4");
  await attempt(frame,{net:"13",total:"5"});
  assert.match(await frame.locator(".ledger-note").innerText(),/unter der Achse/);
  await fields.last().fill("-4");await attempt(frame,{net:"5",total:"13"});
  await snap("bilanz");await proceed(frame);
  await dial(frame,"Höhe bei 0",30);await dial(frame,"Höhe bei 5",35);
  await attempt(frame,{V:"6t-t²"});assert.match(await frame.locator(".result:visible").innerText(),/erste Dreieck/);
  await drag(ctx,[436,191],[436,110]);await attempt(frame,{V:"39-(t-3)^2"});
  await bounds();await snap("kurve");await proceed(frame);
  await worksheet(ctx,[{mistake:{first:5,up:-4,down:4},answer:{first:1,up:4,down:-4}}]);
}
