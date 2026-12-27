import { attempt,proceed,worksheet } from "../../tools/math/worksheet.js";
export default async function(ctx){
  const {frame,assert,snap,bounds}=ctx;
  const pick=i=>frame.getByRole("button",{name:new RegExp("^Blatt "+i+" ·")});
  await pick(3).press("Space");await attempt(frame,{overlap:9,only:0});
  assert.match(await frame.locator(".workpad:visible .result").innerText(),/Blatt 3/);
  await frame.getByRole("button",{name:"Auswahl leeren"}).click();
  for(const i of [1,5,14])await pick(i).click();
  await attempt(frame,{overlap:3,only:6});await bounds();await snap("schnitt");await proceed(frame);
  assert.equal(await frame.locator(".spot-map [aria-pressed=true]").count(),0);
  for(const i of [1,3,4,5,7,8,9,10,11,14,16,18,19])await pick(i).click();
  await attempt(frame,{union:17,why:"zero"});
  assert.match(await frame.locator(".workpad:visible .result").innerText(),/fehlt/);
  await pick(20).click();await attempt(frame,{union:14,why:"twice"});await snap("vereinigt");await proceed(frame);
  await worksheet(ctx,[{mistake:{out:"only",none:3,one:"14/20"},answer:{out:"green",none:6,one:"11/20"}}]);
}
