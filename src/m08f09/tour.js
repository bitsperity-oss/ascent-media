import { nextCase } from "../../tools/math/next-case.js";
import { attempt,proceed } from "../../tools/math/worksheet.js";
import { argument } from "../../tools/math/argument.js";
const initial=async function(ctx){
  const {frame,assert}=ctx;
  await attempt(frame,{form:"odd",square:"c"});
  assert.equal(await frame.locator("[data-check=retry]").count(),2);
  await attempt(frame,{form:"reduced",square:"b"});await proceed(frame);
  await argument(ctx,{bad:"decimal",reason:/1\/3/,order:["p","substitute","q","conclusion"],
    free:"Bei einem vollständig gekürzten p/q folgt durch Quadrieren p²=2q². Eine ungerade Zahl hat ein ungerades Quadrat, also ist p=2k. Damit 4k²=2q² und q²=2k². Auch q ist gerade. Der gemeinsame Faktor zwei widerspricht der vollständigen Kürzung. Die Annahme ist falsch."});
}

export default nextCase(initial,{
  "mistake": {
    "rewrite": "nine",
    "proof": "decimal"
  },
  "answer": {
    "rewrite": "third",
    "proof": "division"
  }
});
