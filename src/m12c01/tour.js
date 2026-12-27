import { dial } from "../../tools/math/scale.js";
import { drag } from "../../tools/math/drag.js";
export default async function(ctx){
  const {frame,assert,snap,bounds}=ctx;
  const keep=frame.getByRole("button",{name:"Umriss merken"}),note=frame.locator(".remark");
  await keep.click();assert.ok(await keep.isDisabled());
  await drag(ctx,[380,154],[380,88]);
  assert.match(await note.innerText(),/Gleiche Ufer/);
  assert.equal(await frame.getByRole("slider",{name:"Krone"}).inputValue(),"9");
  await snap("nebel");await keep.click();
  await drag(ctx,[160,286],[248,286]);
  assert.match(await note.innerText(),/über 2 m/);await keep.click();
  await dial(frame,"Ufer rechts",14);await keep.click();
  assert.match(await note.innerText(),/14 m/);
  await frame.getByRole("button",{name:"Letzten entfernen"}).click();
  assert.doesNotMatch(await note.innerText(),/14 m/);await snap("umriss");
  await frame.getByRole("button",{name:"Zurücksetzen"}).click();
  assert.ok(await keep.isEnabled());await bounds();
}
