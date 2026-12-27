import { dial } from "../../tools/math/scale.js";
import { attempt } from "../../tools/math/worksheet.js";
import { viewDrawing } from "../../tools/math/board.js";
export default async function(ctx){
  const {frame,size,assert,bounds}=ctx;
  await dial(frame,"Marke A",2);
  await attempt(frame,{a:2,b:4,reason:"double"});
  assert.match(await frame.locator(".result").innerText(),/1,2 l/);
  const c=frame.locator("canvas");
  await c.scrollIntoViewIfNeeded();
  const b=await c.boundingBox();
  const pos={position:{x:b.width*145/760,y:b.height*216/400}};
  if(size==="phone")await c.tap(pos);else await c.click(pos);
  assert.equal(await frame.getByRole("slider",{name:"Marke A"}).inputValue(),"20");
  await dial(frame,"Marke B",40);
  await attempt(frame,{a:20,b:40,reason:"same"});
  assert.equal(await frame.locator("[data-check=retry]").count(),3);
  await attempt(frame,{a:2,b:4,reason:"double"});
  assert.match(await frame.locator(".result").innerText(),/gezeigt/);
  await viewDrawing(ctx,"marken");await bounds();
}
