import { worksheet,proceed } from "../../tools/math/worksheet.js";
import { argument } from "../../tools/math/argument.js";
export default async function(ctx){
  const {frame}=ctx;
  await worksheet(ctx,[
    {mistake:{V:"5+4t-t²/2+d",when:4,M:"13+4d",type:"change"},answer:{V:"5+4t+dt-t²/2",when:"d+4",M:"13+4d+d²/2",type:"one"}},
    {mistake:{early:4,low:"12,2",late:4,high:"13,8",gap:0},answer:{early:"19/5",low:"5+3,8²/2",late:"4,2",high:"691/50",gap:"1/50"}}
  ]);
  await proceed(frame);
  await argument(ctx,{bad:"false",reason:/Sprungfunktion/,order:["smooth","up","range","all","chance"],
    free:"M wächst wegen 4 + d > 0 und ist stetig. Der Zwischenwertsatz liefert alle Werte von 12,22 bis 13,82 Litern. Wir kennen keine Verteilung von d."});
  await proceed(frame);
  await worksheet(ctx,[{mistake:{free:"12,2",lost:0,actual:"12,2",capacity:"13",claim:"yes"},
    answer:{free:"61/5",lost:"0,82",actual:"13-1,8²/2",capacity:"13,82",claim:"no"}}]);
}
