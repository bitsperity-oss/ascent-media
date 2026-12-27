import { argument } from "../../tools/math/argument.js";
import { nextCase } from "../../tools/math/next-case.js";

const both=nextCase(ctx=>argument(ctx,{bad:"mix",reason:/Ziel/,order:["midpoint","place","collect","same","unique"],
  free:"Mit d = (b+c)/2 folgt s = a+2(d−a)/3 = (a+b+c)/3. Wegen der Symmetrie treffen die Strecken von B und C nach demselben Anteil von zwei Dritteln ebenfalls S. Ein Drittel bleibt jeweils bis zur Seitenmitte, also 2 zu 1. Zwei Halbierende liegen auf verschiedenen Geraden, denn sonst wären die Ecken kollinear. Also ist der Schnitt eindeutig."}),
  {mistake:{c:"2|3|1",d:"0|0|0",u:"2/3"},answer:{c:"3|9|1",d:"7/2|4,5|1/2",u:"1/3"}});

export default async function(ctx){
  await both(ctx);
  await ctx.page.emulateMedia({reducedMotion:"reduce"});
  await ctx.frame.locator(".illustration canvas").scrollIntoViewIfNeeded();
  await ctx.snap("rueckweg");
}
