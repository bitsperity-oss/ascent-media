import { worksheet,proceed } from "../../tools/math/worksheet.js";
import { argument } from "../../tools/math/argument.js";
export default async function(ctx){
  await worksheet(ctx,[{mistake:{exist:"unique",weight:"absolute"},answer:{exist:"cont",weight:"constant"}}]);
  await proceed(ctx.frame);
  await argument(ctx,{bad:"assume",reason:/Behauptung/,order:["choose","diff","ends","split","apply"],
    free:"Seien F und G Stammfunktionen von f und g. Sie existieren wegen der Stetigkeit. Dann hat aF+bG für feste a,b die Ableitung af+bg. Auswerten an v und u ergibt a(F(v)−F(u))+b(G(v)−G(u)), nach dem Hauptsatz also aI(f)+bI(g)."});
  await proceed(ctx.frame);
  await worksheet(ctx,[{mistake:{net:26,end:46,path:"yes"},answer:{net:-2,end:18,path:"no"}},
    {mistake:{left:4,right:4,derive:"t"},answer:{left:2,right:4,derive:"t+t"}}]);
}
