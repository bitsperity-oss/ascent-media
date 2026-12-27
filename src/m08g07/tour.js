import { attempt,proceed } from "../../tools/math/worksheet.js";
import { draw,viewDrawing } from "../../tools/math/board.js";
export default async function(ctx){
  const {frame,assert,size,bounds}=ctx;
  let result=()=>frame.locator(".workpad:visible .result");
  await draw(frame,["line","A","B"],["circle","B","A"],["cross",0,1]);
  await attempt(frame,{angle:90});
  assert.match(await result().innerText(),/senkrecht/);
  await draw(frame,["circle","A","C"],["circle","C","A"],["cross",2,3],["line","D","E"]);
  await attempt(frame,{angle:90});
  assert.match(await result().innerText(),/gezeigt/);
  await viewDrawing(ctx,"ufer");
  await proceed(frame);
  const answer={r:"2,5",test:"inside"};
  await draw(frame,["radius","A",3],["line","A","B"],["mid","AB"],["cross",1,2]);
  await attempt(frame,answer);
  assert.match(await result().innerText(),/Durchmesser/);
  await draw(frame,size==="phone"?["radius","C",2.5]:["circle","C","A"],["cross",0,3],["line","B","D"]);
  await attempt(frame,answer);
  assert.match(await result().innerText(),/Eine Tangente/);
  await draw(frame,["line","E","B"]);
  await attempt(frame,answer);
  assert.match(await result().innerText(),/gezeigt/);
  await bounds();
  await viewDrawing(ctx,"wege");
}
