import { attempt,proceed } from "../../tools/math/worksheet.js";
import { draw,viewDrawing } from "../../tools/math/board.js";

export default async function(ctx){
  const {frame,assert,bounds,snap}=ctx;
  async function check(values){
    await attempt(frame,values);
    assert.match(await frame.locator(".result:visible").innerText(),/gezeigt/);
    await bounds();
  }
  for(const [i,names] of [["isosceles","right"],["isosceles","equilateral","acute"]].entries()){
    await attempt(frame,{names:names.slice(1)});
    assert.equal(await frame.locator("[data-check=retry]").count(),1);
    await check({names});
    await viewDrawing(ctx,"holz"+i);await proceed(frame);
  }
  await draw(frame,["foot","B","CA"]);
  await attempt(frame,{why:"line"});
  assert.match(await frame.locator(".result:visible").innerText(),/anderes Lot/);
  await frame.getByRole("button",{name:"Schritt zurück",exact:true}).click();
  await draw(frame,["foot","C","AB"]);
  await check({why:"line"});
  await viewDrawing(ctx,"innen");await proceed(frame);
  await draw(frame,["foot","C","AB"]);
  await attempt(frame,{where:"on",kind:"right"});
  assert.equal(await frame.locator("[data-check=retry]").count(),2);
  await check({where:"right",kind:"obtuse"});
  await viewDrawing(ctx,"aussen");await snap("beleg");
}
