import { attempt } from "../../tools/math/worksheet.js";
import { dial } from "../../tools/math/scale.js";
import { viewDrawing } from "../../tools/math/board.js";
export default async function(ctx){
  const {frame,size,assert}=ctx;
  await attempt(frame,{span:0,judge:"same"});
  assert.match(await frame.locator(".result").innerText(),/links/);
  const a=size==="phone"?2:1,b=size==="phone"?9:7;
  await dial(frame,"Kleinster Wert",a);await dial(frame,"Größter Wert",b);
  await attempt(frame,{span:4,judge:"same"});
  assert.equal(await frame.locator("[data-check=retry]").count(),2);
  await attempt(frame,{span:b-a,judge:"no"});
  assert.match(await frame.locator(".result").innerText(),/gezeigt/);
  await viewDrawing(ctx,"streuung");
}
