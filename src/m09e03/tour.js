import { attempt,proceed } from "../../tools/math/worksheet.js";
import { argument } from "../../tools/math/argument.js";
import { viewDrawing } from "../../tools/math/board.js";
export default async function(ctx){
  const {frame,assert,bounds}=ctx;
  await attempt(frame,{right:-16,add:3,D:-13});
  assert.equal(await frame.locator("[data-check=retry]").count(),3);
  await attempt(frame,{right:16,add:9,D:25});
  await viewDrawing(ctx,"quadrat");await proceed(frame);
  await argument(ctx,{order:["scale","add","form","negative","positive","isolate","count"],bad:"bad",reason:/nichtnegative Wurzel/,
    free:"Mit 4a ≠ 0 multiplizieren, 4ac abziehen und b² addieren ergibt (2ax+b)²=b²−4ac=D. Für D<0 ist das unmöglich. Sonst 2ax+b=±√D und x=(−b±√D)/(2a), da a≠0. Umkehrbar. Bei D=0 sind beide Werte gleich, bei D>0 verschieden."});
  await proceed(frame);
  await attempt(frame,{disc:4,plus:2,minus:1,why:"root"});
  assert.equal(await frame.locator(".workpad:visible [data-check=retry]").count(),3);
  await attempt(frame,{plus:1,minus:2,why:"den"});
  await viewDrawing(ctx,"zweige");await bounds();
}
