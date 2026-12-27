import { worksheet,proceed } from "../../tools/math/worksheet.js";
import { argument } from "../../tools/math/argument.js";
export default async function(ctx){
  await worksheet(ctx,[{mistake:{piece:"a²b",count:3},answer:{piece:"b*a*b",count:4}}]);
  await proceed(ctx.frame);
  await argument(ctx,{bad:"direct",reason:/0\/0/,order:["shift","end","divide","limit","finish","base"],
    free:"Bei n=1 ist der Quotient 1. Bei n≥2 und a=x+h, b=x hat S n Produkte mit je n−1 Faktoren. In aS−bS hebt der zweite Term der oberen Reihe den ersten der unteren auf, allgemein j+1 oben mit j unten. Es bleibt aⁿ−bⁿ=(a−b)S. Für h≠0 ist damit der Quotient S. Im Grenzwert geht jeder der Faktoren gegen x, die endliche Summe also gegen n·xⁿ⁻¹."});
  await proceed(ctx.frame);
  await worksheet(ctx,[{mistake:{rate:"-10x^5",zero:0,test:"zero"},answer:{rate:"-2*5*x^4",zero:0,test:"divide"}}]);
}
