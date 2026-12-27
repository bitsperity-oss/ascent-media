import { worksheet,proceed } from "../../tools/math/worksheet.js";
import { argument } from "../../tools/math/argument.js";
export default async function(ctx){
  await worksheet(ctx,[{mistake:{right:36,left:1,gap:35},answer:{right:36,left:0,gap:"36/216"}}]);
  await proceed(ctx.frame);
  await argument(ctx,{bad:"false",reason:/obere Grenze/,order:["forms","cancel","finish","increasing","bound"],
    free:"Bei gemeinsamer Breite 1/n bleiben von den Höhendifferenzen nur q(1)−q(0), denn innen kommt alles zweimal mit umgekehrtem Zeichen vor. Der Abstand ist 1/n l. Weil q steigt, gilt L≤V≤R, also ist der Fehler von L höchstens dieser Abstand."});
  await proceed(ctx.frame);
  await worksheet(ctx,[{mistake:{diff:0,min:0,fault:"sub"},answer:{diff:0,min:"3/8",fault:"order"}}]);
}
