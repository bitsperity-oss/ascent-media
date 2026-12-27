import { attempt,proceed,worksheet } from "../../tools/math/worksheet.js";
import { argument } from "../../tools/math/argument.js";
export default async function(ctx){
  const {frame,assert,snap}=ctx;
  await attempt(frame,{u:3,v:2,prod:5,quot:1,power:1});
  assert.equal(await frame.locator("[data-check=retry]").count(),4);
  await attempt(frame,{v:-2,prod:1,quot:5,power:-6});
  await snap("basis");await proceed(frame);
  await argument(ctx,{bad:"sum",reason:/Multiplikation/,order:["start","sub","raise","div","prod","result"],
    free:"Bei q positiv ungleich 1 und u, v positiv sind a und b die eindeutigen Logarithmen. Setze u=q^a, v=q^b. Die Potenzgesetze ergeben uv=q^(a+b), u/v=q^(a-b) und für alle reellen r auch u^r=q^(ar). Die Logarithmen sind wegen der Eindeutigkeit also die Summe und Differenz der Logarithmen bzw. das r-Fache des Logarithmus von u."});
  await proceed(frame);
  await worksheet(ctx,[{mistake:{one:5,two:1,flip:"yes"},answer:{one:-5,two:-1,flip:"no"}}]);
}
