import { attempt,proceed,worksheet } from "../../tools/math/worksheet.js";
import { argument } from "../../tools/math/argument.js";
export default async function(ctx){
  const {frame,snap,assert}=ctx;
  await attempt(frame,{arc:240,base:60,side:"on"});
  assert.equal(await frame.locator(".workpad:visible [data-check=retry]").count(),3);
  await attempt(frame,{arc:120,base:30,side:"same"});await snap("umkreis");await proceed(frame);
  await argument(ctx,{bad:"same",reason:/Umkehrung/,order:["start","arc","base","side","ray","finish"],
    free:"Bei C und D hat jeder Umkreis einen Gegenbogen von 120°. Der Beobachter liegt mit dem Zentrum am langen Bogen auf derselben Seite. Die Radien bilden mit AB die Winkel (180° − 120°)/2 = 30°. Auf der gewählten Seite haben die beiden Strahlen nur einen Schnittpunkt, also sind beide Mittelpunkte und damit auch die Radien gleich."});
  await proceed(frame);
  await worksheet(ctx,[{mistake:{real:120,need:60,consequence:"yes"},answer:{real:60,need:120,consequence:"no"}}]);
}
