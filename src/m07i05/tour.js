import { attempt } from "../../tools/math/worksheet.js";
import { draw,viewDrawing } from "../../tools/math/board.js";
export default async function(ctx){
  const {frame,assert,bounds,page}=ctx,small=page.viewportSize().width<600;
  const result=frame.locator(".result");
  await draw(frame,["median","A"]);
  await attempt(frame,{why:"common"});
  assert.match(await result.innerText(),/Seitenhalbierende/);
  await frame.getByRole("button",{name:"Schritt zurück",exact:true}).click();
  await draw(frame,["angle",small?"B":"A"],["angle","C"],["cross",1,0]);
  await attempt(frame,{why:"common"});
  assert.match(await result.innerText(),/Lot/);
  await draw(frame,["foot","D","AB"],["foot","D","CA"],["foot","D","BC"]);
  await draw(frame,["circle","D","A"]);
  await attempt(frame,{why:"common"});
  assert.match(await result.innerText(),/Lotfuß/);
  await frame.getByRole("button",{name:"Schritt zurück",exact:true}).click();
  await draw(frame,["circle","D",small?"G":"F"]);
  await attempt(frame,{why:"corners"});
  assert.equal(await frame.locator("[data-check=retry]").count(),1);
  await attempt(frame,{why:"common"});
  assert.match(await result.innerText(),/gezeigt/);
  await viewDrawing(ctx,"garten");await bounds();
}
