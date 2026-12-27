import { worksheet,proceed } from "../../tools/math/worksheet.js";
import { argument } from "../../tools/math/argument.js";
export default async function(ctx){
  const {frame,snap,bounds}=ctx;
  await worksheet(ctx,[{mistake:{w:"5+4t-t²/2",tmax:4,M:"5+4a-8"},
    answer:{w:"5+(2at-t²)/2",tmax:"a",M:"(a^2+10)/2"}}]);
  await proceed(frame);
  await argument(ctx,{bad:"endpoint",reason:/Vor dem Ende/,order:["time","order","top","all","sharp"],
    free:"W(t)=5+a²/2−(t−a)²/2 ist höchstens 5+a²/2. Weil a positiv ist, wächst diese Grenze mit a. Bei t=a=4,2 wird sie erreicht. Ein kleineres Becken würde dann überlaufen."});
  await proceed(frame);
  await worksheet(ctx,[
    {mistake:{peak:"12,2",last:"13,82",h:"11,52",plan:"11,51"},
      answer:{peak:"5+4,2²/2",last:"6*4,2-13",h:"13820/1200",plan:"288/25"}},
    {mistake:{loss:"0,008",space:"0,004",test:"avg"},answer:{loss:"13820-1200*11,51",space:"4",test:"mono"}},
    {mistake:{order:"11,53",p:"same"},answer:{order:"11,52+1/10",p:"either"}},
    {answer:{advice:"Mindestens 11,62 cm bestellen. So bleiben 11,52 cm. Die Endbilanz ist rechnerisch richtig, übersieht aber die frühere Spitze von 13,82 l. Bei echten 10 cm Höhe brauche ich 1382 cm² Boden. Wellen und Messfehler prüfen."},self:true}
  ]);
  await frame.locator(".illustration canvas").scrollIntoViewIfNeeded();
  await bounds();await snap("rueckkehr");
}
