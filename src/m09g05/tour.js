import { argument } from "../../tools/math/argument.js";
import { attempt,proceed } from "../../tools/math/worksheet.js";
import { dial } from "../../tools/math/scale.js";
import { viewDrawing } from "../../tools/math/board.js";
export default async function(ctx){
  const {frame,assert,bounds}=ctx;
  await dial(frame,"Von der Spitze",25);
  await attempt(frame,{dist:2,area:"uG"});
  assert.match(await frame.locator(".result:visible").innerText(),/durch 16/);
  await dial(frame,"Von der Spitze",50);
  await attempt(frame,{dist:4,area:"G*u*u"});
  await viewDrawing(ctx,"schnitt");await proceed(frame);
  await argument(ctx,{order:["cut","similar","lengths","area","equal","reference","result"],bad:"same",reason:/Quadrat und ein Kreis/,
    free:"Bei gleichem h und G schneiden wir in Entfernung uh von der Spitze. Der Strahlensatz skaliert dort alle Längen mit u. Die Fläche ist u²G, auch oben null. In jeder Höhe also gleich groß. Nach Cavalieri haben alle das Volumen der quadratischen Pyramide Gh/3."});
  await proceed(frame);
  await attempt(frame,{u:"low",area:"9/4",volume:288});
  assert.equal(await frame.locator(".workpad:visible [data-check=retry]").count(),3);
  await attempt(frame,{u:"high",area:"20,25",volume:96});
  assert.match(await frame.locator(".result:visible").innerText(),/gezeigt/);
  await bounds();
}
