import { dial } from "../../tools/math/scale.js";
import { drag } from "../../tools/math/drag.js";
export default async function(ctx){
  const {assert,frame,snap,bounds}=ctx;
  const note=frame.locator(".remark"),canvas=frame.locator(".illustration canvas");
  assert.match(await note.innerText(),/Bilanz ist null/);
  await drag(ctx,[267,208],[267,79]);
  assert.match(await note.innerText(),/einzige Insel/);
  await snap("eins");
  await dial(frame,"Ufer A",18);
  assert.match(await note.innerText(),/Berührung/);
  await bounds();await snap("beruehrung");
  await frame.getByRole("slider",{name:"Ufer A",exact:true}).press("ArrowLeft");
  assert.match(await note.innerText(),/äußeren Inseln/);
  await drag(ctx,[493,144],[493,56]);
  assert.equal(await frame.getByRole("slider",{name:"Ufer B",exact:true}).inputValue(),"45");
  await dial(frame,"Ufer A",-45);
  assert.match(await note.innerText(),/negativ/);
  await bounds();await snap("insel");
  await frame.getByRole("button",{name:"Zurücksetzen"}).click();
  assert.match(await note.innerText(),/Bilanz ist null/);
  assert.match(await canvas.getAttribute("aria-label"),/B oben/);
}
