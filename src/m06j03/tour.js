import { worksheet,attempt,proceed } from "../../tools/math/worksheet.js";
import { viewDrawing } from "../../tools/math/board.js";

export default async function(ctx){
  const {frame,size,assert,bounds}=ctx;
  await worksheet(ctx,[{answer:{front:3,right:"a",total:8},mistake:{front:4,right:"equal",total:6}}]);
  await proceed(frame);
  const cells=frame.locator(".blocks-tray button");
  const add=async i=>{
    if(size==="phone")await cells.nth(i).tap();
    else await cells.nth(i).press("ArrowUp");
  };
  for(const i of [2,2,4,4,4])await add(i);
  await attempt(frame,{place:"b"});
  assert.match(await frame.locator(".result:visible").innerText(),/Spalte 1/);
  await add(size==="phone"?0:3);
  await viewDrawing(ctx,"bau");
  await attempt(frame,{place:"a"});
  assert.equal(await frame.locator("[data-check=retry]").count(),1);
  await attempt(frame,{place:"b"});
  await proceed(frame);
  assert.equal(await frame.locator(".blocks-tray button:disabled").count(),5);
  for(let i=0;i<3;i++)await add(1);
  await attempt(frame,{limit:"r"});
  assert.match(await frame.locator(".result:visible").innerText(),/statt zwei/);
  if(size==="phone"){await add(1);await add(1);await add(1);}
  else await cells.nth(1).press("ArrowDown");
  await viewDrawing(ctx,"versteck");
  await attempt(frame,{limit:"r"});
  await proceed(frame);
  await worksheet(ctx,[{answer:{evidence:"Bei A2 leer sind es sechs, mit zwei Würfeln dort sind es acht. B2 verdeckt die Stelle von vorn und A3 von rechts. Beide Umrisse bleiben gleich. Gib mir den Plan mit allen Höhen."},self:true}]);
  await bounds();
}
