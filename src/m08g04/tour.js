import { attempt } from "../../tools/math/worksheet.js";
import { draw,viewDrawing } from "../../tools/math/board.js";
export default async function(ctx){
  const {frame,size,assert}=ctx;
  const answers={places:2,gap:6,why:"all"},result=frame.locator(".result");
  const small=size==="phone";
  await draw(frame,["line","B","A"],["mid","AB"],["cross",1,0]);
  await attempt(frame,answers);
  assert.match(await result.innerText(),/Durchmesser/);
  await draw(frame,["circle","C",small?"B":"A"]);
  await attempt(frame,answers);
  assert.match(await result.innerText(),/gemeinsamen/);
  await draw(frame,small?["cross",1,2]:["cross",2,1]);
  await attempt(frame,{places:1,gap:3,why:"one"});
  assert.equal(await frame.locator("[data-check=retry]").count(),3);
  await attempt(frame,answers);
  assert.match(await result.innerText(),/gezeigt/);
  await viewDrawing(ctx,"orte");
}
