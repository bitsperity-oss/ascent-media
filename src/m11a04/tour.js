import { worksheet,proceed } from "../../tools/math/worksheet.js";
import { argument } from "../../tools/math/argument.js";
export default async function(ctx){
  await worksheet(ctx,[{mistake:{sum:"7/8",last:"1/8",difference:0},answer:{sum:"15/8",last:"1/16",difference:"1-1/16"}}]);
  await proceed(ctx.frame);
  await argument(ctx,{bad:"loss",reason:/Multiplizieren/,order:["start","copy","middle","edge","factor","divide"],
    free:"S_n beginnt bei 1 mit n+1 Gliedern (0 bis n). qS_n hat die Exponenten 1 bis n+1. In der Differenz verschwinden 1 bis n, nur 1-q^(n+1) bleibt, auch für n=0. Links (1-q)S_n. Da q≠1, folgt durch Teilen S_n=(1-q^(n+1))/(1-q)."});
  await proceed(ctx.frame);
  await worksheet(ctx,[{mistake:{neg:5,defect:"multiply",ones:9},answer:{neg:"(1-(-2)^4)/3",defect:"divide",ones:10}}]);
}
