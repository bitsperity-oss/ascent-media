import { attempt,proceed } from "../../tools/math/worksheet.js";
import { argument } from "../../tools/math/argument.js";
import { viewDrawing } from "../../tools/math/board.js";
export default async function(ctx){
  const {frame,assert,bounds}=ctx;
  await attempt(frame,{jump:3,x:"8/3",y:"16/3"});
  assert.equal(await frame.locator("[data-check=retry]").count(),3);
  await attempt(frame,{jump:"1/3",x:2,y:4});
  await viewDrawing(ctx,"drittel");await proceed(frame);
  await viewDrawing(ctx,"wurzel");
  await argument(ctx,{order:["unique","law","one","root","many","end"],bad:"add",reason:/multipliziert/,
   free:"Das Potenzgesetz verlangt (a^(m/n))^n = a^m. Für m=1 ist das a, also muss a^(1/n) die positive n-te Wurzel von a sein. Weil a^m positiv ist, ist allgemein die eindeutige positive n-te Wurzel aus a^m gesucht."});
  await proceed(frame);await attempt(frame,{power:12,result:8,equal:"even"});
  assert.equal(await frame.locator(".workpad:visible [data-check=retry]").count(),3);
  await attempt(frame,{power:6,result:4,equal:"both"});
  await viewDrawing(ctx,"identisch");await bounds();
}
