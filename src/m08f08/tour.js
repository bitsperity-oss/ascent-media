import { attempt,proceed } from "../../tools/math/worksheet.js";
import { argument } from "../../tools/math/argument.js";
export default async function(ctx){
  const {frame,assert,snap}=ctx;
  await attempt(frame,{pairs:"25/2",amount:"4k^2+4k"});
  assert.equal(await frame.locator("[data-check=retry]").count(),2);
  await attempt(frame,{pairs:12,amount:"2k(k+1)"});
  await snap("paare");await proceed(frame);
  await argument(ctx,{bad:"forward",reason:/umgekehrte/,order:["start","expand","odd","conclude"],
    free:"Bei ungeradem n = 2k + 1 mit ganzem k ist n² = 2(2k² + 2k) + 1 ungerade. Bei geradem n² scheidet daher ungerades n aus. n ist gerade."});
}
