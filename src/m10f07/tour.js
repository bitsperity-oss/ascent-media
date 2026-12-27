import { attempt,proceed,worksheet } from "../../tools/math/worksheet.js";
import { viewDrawing } from "../../tools/math/board.js";
export default async function(ctx){
  const {frame,assert,snap,bounds}=ctx;
  await attempt(frame,{a:8,b:8,total:28,same:"no"});
  await proceed(frame);
  const fields=frame.locator(".parallel-sheet input"),copy=()=>frame.getByRole("button",{name:"Beide Spalten ausfüllen"}).click();
  const select=i=>frame.getByRole("button",{name:"Tag "+i+" markieren"}).click();
  await fields.first().fill("=B2+8");await fields.last().fill("=B2+8");await copy();
  assert.match(await frame.locator(".copy-note").innerText(),/C2/);
  await fields.last().fill("=C2+8");await copy();await select(2);
  await attempt(frame,{first:"35,2",second:"38,08"});
  assert.match(await frame.locator(".result:visible").innerText(),/Spalte B/);
  await fields.first().fill("=B2+10%*(100-B2)");
  assert.equal(await frame.locator(".marked").count(),0);
  await fields.last().fill("=C2*(1,5-C2/200)");await copy();
  await select(1);await attempt(frame,{});
  assert.match(await frame.locator(".result:visible").innerText(),/Beginne/);
  await select(2);await attempt(frame,{});
  assert.match(await frame.locator(".copy-value").innerText(),/C3\/200/);
  await viewDrawing(ctx,"tabelle");await bounds();await proceed(frame);
  await worksheet(ctx,[
    {mistake:{diff:"0,08",test:"c"},answer:{diff:"2,88",test:"b"}},
    {mistake:{bareA:0,bareB:0,fixed:"100"},answer:{bareA:10,bareB:0,fixed:"100;0"}}
  ]);
}
