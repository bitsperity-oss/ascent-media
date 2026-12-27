import { attempt,proceed } from "../../tools/math/worksheet.js";
import { dial } from "../../tools/math/scale.js";
import { viewDrawing } from "../../tools/math/board.js";
export default async function(ctx){
  const {frame,assert,bounds}=ctx;
  const note=frame.getByRole("button",{name:"Messung notieren"});
  await note.click();await note.click();
  assert.equal(await frame.locator(".observation-list li").count(),1);
  await dial(frame,"Uferposition",225);await note.click();
  await attempt(frame,{predict:50});
  assert.match(await frame.locator(".result:visible").innerText(),/drei verschiedene/);
  await dial(frame,"Uferposition",350);await note.click();
  await frame.getByRole("button",{name:"Letzte zurücknehmen"}).click();
  await dial(frame,"Uferposition",310);await note.click();
  assert.equal(await frame.locator(".observation-list li").filter({hasText:"50°"}).count(),3);
  await viewDrawing(ctx,"messreihe");await attempt(frame,{predict:50});await proceed(frame);
  await attempt(frame,{new:140,proof:"all"});
  await attempt(frame,{new:70,proof:"some"});
  assert.match(await frame.locator(".result:visible").innerText(),/gezeigt/);
  await viewDrawing(ctx,"vermutung");await bounds();
}
