import { attempt,proceed } from "../../tools/math/worksheet.js";
import { viewDrawing } from "../../tools/math/board.js";
export default async function(ctx){
  const {frame,size,assert,bounds}=ctx;
  const panel=frame.locator(".workpad:visible");
  await attempt(frame,{s:"0|5",d:"5|7"});
  assert.equal(await panel.locator("[data-check=retry]").count(),2);
  await attempt(frame,{s:"1/3|21/4",d:"16|16"});
  await viewDrawing(ctx,"geraden");await proceed(frame);
  await attempt(frame,{A:"4|8",B:"8|11",C:"11|13"});
  assert.equal(await panel.locator("[data-check=retry]").count(),1);
  await frame.getByRole("button",{name:"C",exact:true}).click();
  const c=frame.locator(".coord-plane");
  await c.scrollIntoViewIfNeeded();
  const r=await c.boundingBox();
  const position={x:(62+11*19)*r.width/760,y:(50+2.75*19)*r.height/400};
  if(size==="phone")await c.tap({position});else await c.click({position});
  assert.equal(await panel.locator('input[name$="-C"]').inputValue(),"11 | 13,25");
  await attempt(frame,{});await viewDrawing(ctx,"treppe");await proceed(frame);
  await attempt(frame,{f:"20|20",why:"a"});
  assert.equal(await panel.locator("[data-check=retry]").count(),1);
  await attempt(frame,{why:"b"});
  assert.match(await panel.locator(".result").innerText(),/gezeigt/);
  await viewDrawing(ctx,"fixpunkt");await bounds();
}
