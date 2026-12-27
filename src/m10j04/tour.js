import { attempt,proceed } from "../../tools/math/worksheet.js";
import { argument } from "../../tools/math/argument.js";
export default async function(ctx){
  const {frame,assert}=ctx;
  await attempt(frame,{odd:"works",index:"2k+2"});
  assert.equal(await frame.locator("[data-check=retry]").count(),2);
  await attempt(frame,{odd:"no",index:"(2k+2)/2"});await proceed(frame);
  await argument(ctx,{bad:"wrong",reason:/ungerade/,order:["start","new","larger","index","even","conflict","end"],
    free:"Angenommen m = 2k mit ganzem k sei die größte gerade Zahl. Dann ist 2(k+1) gerade und um 2 größer als m. Widerspruch. Es gibt keine größte gerade Zahl."});
}
