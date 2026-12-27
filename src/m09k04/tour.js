import { attempt,proceed,worksheet } from "../../tools/math/worksheet.js";
import { argument } from "../../tools/math/argument.js";
export default async function(ctx){
  const {frame,assert,snap}=ctx;
  for(const [i,op] of ["add","sub","one"].entries()){
    await attempt(frame,{op:i?"add":"one",sight:108,arc:216});
    assert.equal(await frame.locator(".workpad:visible [data-check=retry]").count(),3);
    await attempt(frame,{op,sight:54,arc:108});await snap("lage"+i);await proceed(frame);
  }
  await argument(ctx,{bad:"example",reason:/Standorte/,order:["draw","base","double","edge","inside","out","done"],
    free:"Bei beliebigen Kreispunkten nehme ich den Durchmesser CD. Für P gleich A oder B und ungleich D ist OCP gleichschenklig. Der Außenwinkel POD beträgt zweimal den Basiswinkel PCD. Bei O im Innern addiere ich die Teile, außerhalb bilde ich die Differenz, am Rand reicht ein Dreieck. Dasselbe gilt für die Bögen ohne C und damit für die doppelten Winkel."});
  await proceed(frame);
  await worksheet(ctx,[{mistake:{sight:54,arc:108,reason:"small"},answer:{sight:126,arc:252,reason:"far"}}]);
}
