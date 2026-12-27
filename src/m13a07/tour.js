import { worksheet,attempt,proceed } from "../../tools/math/worksheet.js";
import { argument } from "../../tools/math/argument.js";
import { drag } from "../../tools/math/drag.js";
export default async function(ctx){
  const {frame,bounds,assert,snap}=ctx;
  await worksheet(ctx,[
    {mistake:{p:"-a",q:"a²",sign:"zero"},answer:{p:"1-x*a",q:"a*(x*a-2)",sign:"p"}},
    {mistake:{hm:"a",hy:"1/(ae)",wx:"2a",wy:"2/(ae²)",switch:"only"},
      answer:{hm:"a^(-1)",hy:"(ae+1)/(a*e)",wx:"2/a",wy:"1+2/(a*e*e)",switch:"down"}}
  ]);
  await proceed(frame);
  await argument(ctx,{bad:"easy",reason:/Gegenbeispiel/,order:["setup","square","left","bound","finish"],
    free:"Bei x > 0 gilt exp(ax/2) > ax/2. Nach Quadrieren folgt 0 < x/exp(ax) < 4/(a²x) und damit der Grenzwert 0. Die Asymptote ist y = 1 von oben. Für x < 0 gilt f(x) < 1+x, also links Grenzwert minus unendlich."});
  await proceed(frame);
  await attempt(frame,{turn:1.3,other:"4/3",fit:"height"});
  assert.match(await frame.locator(".result:visible").innerText(),/rechts vom Ziel/);
  await drag(ctx,[272,138],[182,223]);await attempt(frame,{turn:"3/2",other:"20/13",fit:"no"});
  assert.match(await frame.locator(".result:visible").innerText(),/gezeigt/);
  await frame.locator(".illustration canvas").scrollIntoViewIfNeeded();
  await bounds();await snap("impuls");
}
