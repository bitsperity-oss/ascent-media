import { argument } from "../../tools/math/argument.js";
import { worksheet,proceed } from "../../tools/math/worksheet.js";
export default async function(ctx){
  await argument(ctx,{bad:"fixed",reason:/stillstehenden/,order:["sum","next","dist","geom","abs","end"],
    free:"Alle Abgänge sind Zugänge, also Bₖ = 300 − Aₖ. Einsetzen ergibt Aₖ₊₁ = 0,7Aₖ + 30 und Dₖ₊₁ = 0,7Dₖ für Dₖ = Aₖ − 100. Dₙ = 0,7ⁿD₀ stimmt für n = 0. Die Rekursion multipliziert im Schritt n zu n + 1 mit 0,7. Somit ist der Abstand 0,7ⁿ|D₀|. Er geht gegen null, weil die Basis zwischen null und eins liegt. Also Aₙ → 100 und Bₙ → 200."});
  await proceed(ctx.frame);
  await worksheet(ctx,[{mistake:{n:14,before:2,after:1},answer:{n:15,before:"200*0,7^14",after:"0,950"}},
    {mistake:{x:150,q:1,a:150,claim:"half"},answer:{x:150,q:-1,a:0,claim:"always"}}]);
}
