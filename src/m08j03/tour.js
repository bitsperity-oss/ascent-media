import { attempt } from "../../tools/math/worksheet.js";
import { dial } from "../../tools/math/scale.js";
import { viewDrawing } from "../../tools/math/board.js";
export default async function(ctx){
  const {frame,assert,bounds}=ctx;
  await dial(frame,"Minimum",4);
  await attempt(frame,{iqr:4,range:7});
  assert.match(await frame.locator(".result").innerText(),/links nach rechts/);
  await dial(frame,"Minimum",1);
  await dial(frame,"Maximum",8);
  await attempt(frame,{iqr:4,range:7});
  assert.match(await frame.locator(".result").innerText(),/Unteres Quartil/);
  await dial(frame,"Unteres Quartil",2);
  await dial(frame,"Oberes Quartil",6);
  await dial(frame,"Median",4);
  await attempt(frame,{iqr:7,range:4});
  assert.equal(await frame.locator("[data-check=retry]").count(),2);
  await attempt(frame,{iqr:4,range:7});
  assert.match(await frame.locator(".result").innerText(),/gezeigt/);
  await viewDrawing(ctx,"kasten");await bounds();
}
