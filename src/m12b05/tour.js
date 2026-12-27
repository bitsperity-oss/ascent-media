import { worksheet,proceed } from "../../tools/math/worksheet.js";
import { argument } from "../../tools/math/argument.js";
export default async function(ctx){
  await worksheet(ctx,[{mistake:{where:"zero",claim:"none"},answer:{where:"pos",claim:"inside"}}]);
  await proceed(ctx.frame);
  await argument(ctx,{order:["start","chain","substitute","last"],bad:"omit",reason:/Faktor fehlt/,
    free:"Bei x > 0 sind beide Funktionen an den benutzten Stellen differenzierbar. Aus exp(ln x) = x folgt exp(ln x) · (ln x)′ = 1. Da exp(ln x) = x > 0, liefert Division durch x die Ableitung 1/x."});
  await proceed(ctx.frame);
  await worksheet(ctx,[{mistake:{slope:"x",first:"1/4",next:4},answer:{slope:"x^(-1)",first:4,next:"0,25"}}]);
}
