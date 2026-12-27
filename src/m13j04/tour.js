import { worksheet,proceed } from "../../tools/math/worksheet.js";
import { argument } from "../../tools/math/argument.js";

export default async function(ctx){
  await worksheet(ctx,[{mistake:{flip:"exchange",hit:"unique"},answer:{flip:"negate",hit:"stop"}}]);
  await proceed(ctx.frame);
  await argument(ctx,{bad:"strict",reason:/schwache Ungleichung/,order:["keep","monotone","width","limit","midpoint","continuous","squeeze"],
    free:"Bei keinem exakten Treffer ersetzen wir den Rand mit demselben Vorzeichen wie die Mitte. Das gibt geschachtelte abgeschlossene Intervalle mit f(aₙ)<0<f(bₙ). Die beschränkten monotonen Randfolgen konvergieren in den reellen Zahlen, und ihre Differenz L/2ⁿ geht gegen null. Der gemeinsame Grenzwert ξ liegt in jedem abgeschlossenen Intervall. Stetigkeit gibt f(ξ)≤0 und f(ξ)≥0, also f(ξ)=0. Die Intervallmitten haben Abstand höchstens L/2ⁿ⁺¹ von ξ, der gegen 0 geht."});
  await proceed(ctx.frame);
  await worksheet(ctx,[{mistake:{n:9,before:"5/512",after:"5/1024",claim:"never"},answer:{n:8,before:"5/256",after:"10/1024",claim:"possible"}}]);
}
