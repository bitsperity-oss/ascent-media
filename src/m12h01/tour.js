import { dial } from "../../tools/math/scale.js";
import { drag } from "../../tools/math/drag.js";
import { cube } from "../../shared/math/scenes/slate-cube.js";
export default async function(ctx){
  const {assert,frame,snap,bounds}=ctx;
  const note=frame.locator(".remark");
  assert.match(await note.innerText(),/3 unter/);
  await drag(ctx,cube.project([0,0,5]),cube.project([0,0,2]));
  assert.match(await note.innerText(),/einziger Bodenpunkt/);
  await snap("ecke");
  await frame.getByRole("slider",{name:"Höhe A"}).press("ArrowLeft");
  assert.match(await note.innerText(),/parallel/);
  await snap("schwebend");
  await dial(frame,"Höhe A",6);
  await dial(frame,"Höhe B",0);
  assert.match(await note.innerText(),/nur in B/);
  await bounds();await snap("beruehrung");
  await dial(frame,"Höhe A",0);
  assert.match(await note.innerText(),/Kante liegt/);
  await dial(frame,"Höhe C",0);
  assert.match(await note.innerText(),/gesamte Fläche/);
  await snap("boden");
  await frame.getByRole("button",{name:"Zurücksetzen"}).click();
  assert.match(await note.innerText(),/3 unter/);
}
