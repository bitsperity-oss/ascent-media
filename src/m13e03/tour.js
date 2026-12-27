import { argument } from "../../tools/math/argument.js";
import { worksheet,proceed } from "../../tools/math/worksheet.js";
export default async function(ctx){
  await argument(ctx,{bad:"reverse",reason:/Ziel minus Start/,order:["n","m","subtract","remove","length","direction"],
    free:"Es gilt m = (a+b)/2 und n = (a+c)/2. Daher n−m = (c−b)/2. Der von null verschiedene Vektor von B nach C wird mit einem positiven Faktor 1/2 multipliziert. Das ergibt dieselbe Richtung und die halbe Länge. Also ist MN parallel zu BC und halb so lang."});
  await proceed(ctx.frame);
  await worksheet(ctx,[{mistake:{pq:"4|2|0",sr:"-4|-2|0",qr:"-1|3|1",dot:0,claim:"right"},
    answer:{pq:"8/2|2|0",sr:"4|2|0",qr:"-1|3|-1",dot:"-4+6",claim:"plane"}}]);
  await ctx.frame.locator(".illustration canvas").scrollIntoViewIfNeeded();
  await ctx.snap("rahmen");
}
