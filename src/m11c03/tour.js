import { worksheet,proceed } from "../../tools/math/worksheet.js";
import { argument } from "../../tools/math/argument.js";
export default async function(ctx){
  await worksheet(ctx,[{mistake:{factor:"minus",result:"h+4"},answer:{factor:"double",result:"4+h-2²"}}]);
  await proceed(ctx.frame);
  await argument(ctx,{bad:"trap",reason:/0\/0/,order:["start","plus","expand","bound","divide","end"],
    free:"Bei h≥−4, h≠0 erweitere ich mit √(4+h)+2≥2. Oben bleibt 4+h−4=h. Kürzen liefert 1/(√(4+h)+2). Die Wurzeldifferenz ist im Betrag höchstens |h|/2 und geht beidseitig gegen 0. Der Nenner geht gegen 4≠0. Der Grenzwert und damit f′(4) ist 1/4."});
  await proceed(ctx.frame);
  await worksheet(ctx,[{mistake:{nine:"1/3",edge:"zero"},answer:{nine:"1/(2*3)",edge:"infinite"}}]);
}
