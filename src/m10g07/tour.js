import { attempt,proceed,worksheet } from "../../tools/math/worksheet.js";
import { viewDrawing } from "../../tools/math/board.js";
export default async function(ctx){
  const {frame,assert,bounds,snap}=ctx;
  await attempt(frame,{known:"r",ask:"a"});
  assert.equal(await frame.locator("[data-check=retry]").count(),2);
  await attempt(frame,{known:"a",ask:"r"});
  await viewDrawing(ctx,"nacht");await proceed(frame);
  const cells=frame.locator(".ledger input");
  for(const [i,n] of [90,10,5,855,135,865].entries())await cells.nth(i).fill(String(n));
  await attempt(frame,{miss:10});
  assert.match(await frame.locator(".ledger-note").innerText(),/still · Alarm/);
  await cells.nth(2).fill("900/20");await attempt(frame,{});await bounds();await snap("frequenz");await proceed(frame);
  await worksheet(ctx,[
    {mistake:{true:"9/10",false:"5/100",why:"alarm"},answer:{true:"90/135",false:"1/3",why:"quiet"}},
    {mistake:{real:18,error:100,share:"2/3",why:"rate"},answer:{real:18,error:99,share:"2/13",why:"base"}}
  ]);
}
