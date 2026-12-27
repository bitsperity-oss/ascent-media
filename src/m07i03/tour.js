import { attempt,proceed } from "../../tools/math/worksheet.js";
import { draw,viewDrawing } from "../../tools/math/board.js";
export default async function(ctx){
  const {frame,assert,bounds,page}=ctx;
  const mobile=page.viewportSize().width<600;
  const k=mobile?"D":"C";
  const message=frame.locator(".workpad:visible .result");
  await draw(frame,["radius","A",mobile?5:4],["radius","B",mobile?4:5],["cross",0,1]);
  await frame.getByRole("button",{name:"Schritt zurück",exact:true}).click();
  await frame.getByRole("button",{name:"Wiederherstellen",exact:true}).click();
  await attempt(frame,{count:"1"});
  assert.match(await message.innerText(),/Verbinde/);
  await draw(frame,["segment",k,"B"],["segment","A",k]);
  await attempt(frame,{count:"2"});
  assert.equal(await frame.locator("[data-check=retry]").count(),1);
  await attempt(frame,{count:"1"});
  await viewDrawing(ctx,"dreieck");
  await bounds();await proceed(frame);
  await draw(frame,["radius","A",2],["radius","B",3],["cross",0,1]);
  await attempt(frame,{sum:"2+3=5",reason:"zero"});
  assert.match(await message.innerText(),/gezeigt/);
  await viewDrawing(ctx,"grenze");await bounds();
}
