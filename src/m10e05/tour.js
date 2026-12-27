import { attempt,proceed } from "../../tools/math/worksheet.js";
import { viewDrawing } from "../../tools/math/board.js";
export default async function(ctx){
  const {frame,size,assert,bounds}=ctx;
  const panel=frame.locator(".workpad:visible");
  async function set(x,y){
    const c=frame.locator(".coord-plane");
    await c.scrollIntoViewIfNeeded();
    const r=await c.boundingBox();
    const position={x:(64+(x+2)*386/7)*r.width/760,y:(48+(5-y)*303/8)*r.height/400};
    if(size==="phone")await c.tap({position});
    else await c.click({position});
  }
  await attempt(frame,{a:"0|1",arg:2});
  assert.equal(await panel.locator("[data-check=retry]").count(),2);
  await set(2,1);await attempt(frame,{arg:1});
  await viewDrawing(ctx,"potenz");await proceed(frame);
  await set(2,1);await set(1,3);
  assert.equal(await panel.locator('input[name$="-start"]').inputValue(),"1 | 3");
  await attempt(frame,{domain:"a"});
  assert.equal(await panel.locator("[data-check=retry]").count(),1);
  await attempt(frame,{domain:"b"});
  await viewDrawing(ctx,"wurzel");await proceed(frame);
  await attempt(frame,{a:"2|1",why:"a"});
  assert.equal(await panel.locator("[data-check=retry]").count(),1);
  await attempt(frame,{a:"(2|−2/2)"});
  assert.match(await panel.locator(".result").innerText(),/gezeigt/);
  await viewDrawing(ctx,"basis");await bounds();
}
