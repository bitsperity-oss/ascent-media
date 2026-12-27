import { worksheet,proceed } from "../../tools/math/worksheet.js";
import { argument } from "../../tools/math/argument.js";
export default async function(ctx){
  await worksheet(ctx,[{mistake:{height:"3/2",tile:"9/4",c:4,d:2},answer:{height:2.25,tile:"9/8",c:8,d:3}},
    {mistake:{inner:"3k",changes:"k",argument:"one"},answer:{inner:"3k+3k",changes:"k*k",argument:"cancel"}}]);
  await proceed(ctx.frame);
  await argument(ctx,{bad:"wrong",reason:/Anzahl/,order:["top","gap","count","expand","limit","end"],
    free:"Rechte Höhen (2k/n)² wegen Monotonie mal Breite 2/n liefern 8k²/n³. Mit F(n) ist O = (8/6)(1+1/n)(2+1/n) → 8/3. O−U = 8/n → 0, also haben beide und das eingeschlossene Integral denselben Grenzwert."});
  await proceed(ctx.frame);
  await worksheet(ctx,[{mistake:{unit:"4/3",three:3,rule:"b/3"},answer:{unit:"1/3",three:9,rule:"b*b*b/3"}}]);
}
