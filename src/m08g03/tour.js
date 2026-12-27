import { attempt,proceed } from "../../tools/math/worksheet.js";
import { argument } from "../../tools/math/argument.js";
import { viewDrawing } from "../../tools/math/board.js";
export default async function(ctx){
  const {frame,assert}=ctx;
  await attempt(frame,{move:"same"});
  assert.equal(await frame.locator("[data-check=retry]").count(),1);
  await attempt(frame,{move:"swap"});
  await viewDrawing(ctx,"drehung");
  await proceed(frame);
  await argument(ctx,{bad:"circle",reason:/voraussetzen/,order:["turn","rect","equal","half"],
    free:"Bei halber Drehung entstehen parallele Gegenseiten, wegen des rechten Winkels also ein Rechteck. Seine gleich langen Diagonalen werden beide von M halbiert. Damit sind MA, MB und MC gleich lang."});
  await proceed(frame);
  await attempt(frame,{length:"same"});
  await viewDrawing(ctx,"kreis");
}
