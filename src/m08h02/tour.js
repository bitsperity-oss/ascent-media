import { attempt,proceed } from "../../tools/math/worksheet.js";
import { viewDrawing } from "../../tools/math/board.js";
export default async function(ctx){
  const {frame,size,assert,page}=ctx;
  await attempt(frame,{A:"4|0",B:"0|4",C:"2|8",length:4});
  assert.equal(await frame.locator("[data-check=retry]").count(),3);
  const canvas=frame.locator(".coord-plane");
  await canvas.scrollIntoViewIfNeeded();
  await frame.waitForFunction(()=>document.querySelector(".coord-plane").getAttribute("aria-label").includes("B′ bei 0|4"));
  await ctx.snap("zusammen");
  await frame.getByRole("button",{name:"B′",exact:true}).click();
  const b=await canvas.boundingBox();
  const pos={x:(380-2.5*30.6)*b.width/760,y:(42+30.6)*b.height/400};
  if(size==="phone")await canvas.tap({position:pos});
  else await canvas.click({position:pos});
  assert.equal(await frame.locator('input[name$="-B"]').inputValue(),"0 | 8");
  await attempt(frame,{C:"(4|8)",length:8});
  await viewDrawing(ctx,"doppelt");
  assert.match(await canvas.getAttribute("aria-label"),/B′ bei 0 \| 8/);
  await proceed(frame);
  await attempt(frame,{A:"1|0",B:"0|2",C:"1|2",length:-2});
  assert.equal(await frame.locator(".workpad:visible [data-check=retry]").count(),4);
  await attempt(frame,{A:"−1|0",B:"0|-2",C:"(-2/2|−2)",length:2});
  assert.match(await frame.locator(".workpad:visible .result").innerText(),/gezeigt/);
  await viewDrawing(ctx,"halb");
}
