import { attempt,proceed,worksheet } from "../../tools/math/worksheet.js";
import { viewDrawing } from "../../tools/math/board.js";
export default async function(ctx){
  const {frame,assert}=ctx;
  const cells=frame.locator(".ledger input");
  for(const [i,n] of [10,10,5,45,40,45].entries())await cells.nth(i).fill(String(n));
  await attempt(frame,{union:35});
  assert.match(await frame.locator(".ledger-note").innerText(),/abseits · kein Moos/);
  await cells.nth(3).fill("35");await attempt(frame,{union:25});
  await viewDrawing(ctx,"bach");await proceed(frame);
  await worksheet(ctx,[
    {mistake:{m:"1/4",mb:"2/3",bm:"1/2",dep:"yes"},answer:{m:"15/60",mb:"10/20",bm:"10/15",dep:"no"}},
    {mistake:{count:10,cause:"c"},answer:{count:5,cause:"s"}}
  ]);
}
