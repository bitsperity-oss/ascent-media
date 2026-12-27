import { attempt,proceed,worksheet } from "../../tools/math/worksheet.js";
import { viewDrawing } from "../../tools/math/board.js";
export default async function(ctx){
  const {frame,assert}=ctx;
  const cells=frame.locator(".ledger input");
  for(const [i,x] of [8,6,2,10,10,10,12,14,16].entries())await cells.nth(i).fill(String(x));
  await attempt(frame,{data:"up",fixed:10});
  assert.match(await frame.locator(".ledger-note").innerText(),/Start 11, Schritt 3/);
  await cells.nth(8).fill("2*14-10");await attempt(frame,{});
  await viewDrawing(ctx,"wege");await proceed(frame);
  await worksheet(ctx,[{mistake:{next:"2d",gap:"d",after:"10,002",reason:"s"},
    answer:{next:"2*(10+d)-10",gap:"d+d",after:"10+2^10/1000",reason:"u"}}]);
}
