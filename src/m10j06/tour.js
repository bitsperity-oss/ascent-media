import { attempt,proceed } from "../../tools/math/worksheet.js";
import { argument } from "../../tools/math/argument.js";
export default async function(ctx){
  const {frame,assert,snap}=ctx;
  await attempt(frame,{base:3,extra:0,enough:"yes"});
  assert.equal(await frame.locator("[data-check=retry]").count(),2);
  await attempt(frame,{extra:3,enough:"no"});await proceed(frame);
  await attempt(frame,{c:0,q:"4k"});
  assert.equal(await frame.locator("[data-check=retry]").count(),2);
  await attempt(frame,{c:3,q:"(12k+3)/3"});await snap("faktor");await proceed(frame);
  await argument(ctx,{bad:"loop",reason:/Ziel/,order:["start","assume","split","replace","step","final"],
    free:"Bei n=1 ist 3 teilbar durch 3. Für ganzes n ab 1 sei 4^n-1=3k mit ganzem k. Dann ist 4^(n+1)-1=4(4^n-1)+3=12k+3=3(4k+1), ein ganzes Vielfaches von 3. Durch Induktion gilt es für alle n ab 1."});
}
