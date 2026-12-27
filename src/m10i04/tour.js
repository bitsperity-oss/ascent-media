import { attempt,proceed,worksheet } from "../../tools/math/worksheet.js";
import { dial } from "../../tools/math/scale.js";
export default async function(ctx){
  const {assert,frame,snap,bounds}=ctx;
  await attempt(frame,{same:4});
  assert.match(await frame.locator(".result:visible").innerText(),/Punkt A/);
  for(const [k,v] of Object.entries({A:1,B:3,C:3,D:5}))await dial(frame,"Höhe "+k,v);
  await attempt(frame,{same:2});await snap("punkte");await bounds();await proceed(frame);
  const fields=frame.locator(".ledger input");
  for(const [i,n] of ["0","-1","0","1"].entries())await fields.nth(i).fill(n);
  await attempt(frame,{direction:"over"});
  assert.match(await frame.locator(".ledger-note").innerText(),/Abweichung B/);
  await fields.nth(1).fill("1");await attempt(frame,{direction:"under"});await snap("fehler");await proceed(frame);
  await worksheet(ctx,[{mistake:{first:"0,5",mean:"0,5",limit:"safe"},answer:{first:"-1/2",mean:0,limit:"test"}}]);
}
