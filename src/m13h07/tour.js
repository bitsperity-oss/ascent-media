import { worksheet,proceed } from "../../tools/math/worksheet.js";
import { argument } from "../../tools/math/argument.js";

export default async function(ctx){
  await worksheet(ctx,[
    {mistake:{a:-2,b:-1,sort:"same"},answer:{a:2,b:1,sort:"reverse"}},
    {mistake:{list:"a",square:1,test:"all"},answer:{list:"b",square:-1,test:"one"}}
  ]);
  await proceed(ctx.frame);
  await argument(ctx,{bad:"picture",reason:/Wörterbuchordnung/,order:["assume","cases","negative","positive","all","one","done"],
    free:"In einer beliebigen Körperordnung ist für jedes z ungleich 0 entweder z positiv oder, durch Addieren von −z zu z < 0, die Zahl −z positiv. Da Produkte positiver Zahlen positiv sind und z² = (−z)², ist z² > 0. Insbesondere 1 = 1² > 0, also nach Addition von −1 auch −1 < 0. Zugleich müsste i² > 0 sein, doch i² = −1. Das widerspricht einer verträglichen Ordnung, die bloße Sortierung bleibt möglich."});
  await proceed(ctx.frame);
  await worksheet(ctx,[{mistake:{extra:"maybe"},answer:{extra:"no"}}]);
}
