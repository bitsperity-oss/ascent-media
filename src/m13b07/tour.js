import { argument } from "../../tools/math/argument.js";
import { worksheet,proceed } from "../../tools/math/worksheet.js";
export default async function(ctx){
  await argument(ctx,{bad:"hole",reason:/Nenner/,order:["body","log","power","shrink","grow","done"],
    free:"Integriere πx^(−2a) von 1 bis R. Bei 2a = 1 wächst π ln R unbeschränkt. Sonst liefert b = 1 − 2a den Wert π(R^b − 1)/b. Für b > 0 wächst er unbeschränkt, für b < 0 geht R^b gegen null und das Volumen gegen π/(2a − 1). Also genau für a > 1/2."});
  await proceed(ctx.frame);
  await worksheet(ctx,[{mistake:{v:"1000pi",n:1,flat:"log"},answer:{v:"π/0,002",n:500,flat:"no"}}]);
}
