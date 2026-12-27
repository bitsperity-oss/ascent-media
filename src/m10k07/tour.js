import { attempt,proceed } from "../../tools/math/worksheet.js";
import { argument } from "../../tools/math/argument.js";
export default async function(ctx){
  const {assert,frame,snap,bounds}=ctx;
  await attempt(frame,{left:1,right:3,short:"equal"});
  assert.equal(await frame.locator("[data-check=retry]").count(),2);
  await attempt(frame,{left:-1,short:"same"});await proceed(frame);
  await attempt(frame,{middle:1,why:"yes"});
  assert.equal(await frame.locator("[data-check=retry]:visible").count(),1);
  await attempt(frame,{why:"no"});await snap("symmetrie");await bounds();await proceed(frame);
  await argument(ctx,{bad:"trap",reason:/Übereinstimmung/,order:["start","right","left","same","end"],
    free:"Bei 0<h≤2 ist links die Steigung (3-(3+h))/h=-1, rechts ((3+3h)-3)/h=3. Selbst wenn h beliebig klein wird bleiben die einseitigen Steigungen verschieden. Daher gibt es keine gemeinsame Steigung."});
}
