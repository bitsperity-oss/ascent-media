import { argument } from "../../tools/math/argument.js";
import { attempt,proceed,worksheet } from "../../tools/math/worksheet.js";
export default async function(ctx){
  const {frame,assert,snap}=ctx;
  await attempt(frame,{n:9,piece:"2k+3"});
  assert.equal(await frame.locator("[data-check=retry]").count(),2);
  await attempt(frame,{n:10,piece:"3+(k-1)*2"});await snap("sigma");await proceed(frame);
  await attempt(frame,{pair:24,twice:240,sum:240});
  await attempt(frame,{pair:24,twice:240,sum:120});
  await ctx.page.emulateMedia({reducedMotion:"reduce"});await snap("doppelt");await proceed(frame);
  await argument(ctx,{bad:"odd",reason:/mittlere/,order:["reverse","pair","invariant","total","finish"],free:"Die n Werte rückwärts unter die erste Reihe legen. In Spalte k treffen a+(k−1)d und b−(k−1)d zusammen. Das ergibt immer a+b. Die n Spalten zählen jede Zeile mit. Deshalb ist S = n(a+b)/2."});
  await proceed(frame);
  await worksheet(ctx,[{mistake:{general:"n(a+b)",value:50,middle:"out"},answer:{general:"(na+nb)/2",value:25,middle:"twice"}}]);
}
