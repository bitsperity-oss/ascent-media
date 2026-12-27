import { draw,viewDrawing } from "../../tools/math/board.js";
import { attempt } from "../../tools/math/worksheet.js";
export default async function(ctx){
  const {frame,size,assert,bounds,snap}=ctx;
  const lock=()=>frame.getByRole("button",{name:"Dreieck übernehmen"}).click();
  const h=frame.getByRole("slider",{name:"Höhe"});
  await lock();
  await h.press("ArrowLeft");
  await lock();
  assert.match(await frame.locator(".illustration").innerText(),/Genau 90/);
  await h.press("Home");await h.press("ArrowRight");
  await frame.getByRole("slider",{name:"Versatz"}).press(size==="phone"?"Home":"ArrowRight");
  await snap("eigen");await lock();
  await draw(frame,["mid","AB"]);
  await frame.getByRole("button",{name:"Beispiel ändern"}).click();
  await lock();
  assert.equal(await frame.locator(".board li").count(),0);
  await draw(frame,["mid","CA"],["mid",size==="phone"?"BC":"AB"],["cross",0,1]);
  await attempt(frame,{equal:"pair",outside:"a"});
  assert.match(await frame.locator(".result").innerText(),/Kreis/);
  await draw(frame,["circle","D",size==="phone"?"A":"C"]);
  await attempt(frame,{equal:"distance",outside:"b"});
  assert.equal(await frame.locator("[data-check=retry]").count(),2);
  await attempt(frame,{equal:"pair",outside:"a"});
  assert.match(await frame.locator(".result").innerText(),/gezeigt/);
  await viewDrawing(ctx,"aussen");await bounds();
}
