import { dial } from "../../tools/math/scale.js";
export default async function({assert,frame,snap,page,bounds}){
  const button=name=>frame.getByRole("button",{name,exact:true});
  const press=name=>button(name).click(),next=()=>press("Nächster Abend");
  const read=()=>frame.locator(".remark").innerText();
  const pins=frame.locator(".log-pins li");
  assert.match(await read(),/A 240 · B 60/);
  await press("Festhalten");await next();
  assert.match(await read(),/A 198 · B 102/);
  await frame.locator("canvas").scrollIntoViewIfNeeded();
  await snap("wechsel");await bounds();
  await press("Festhalten");assert.equal(await pins.count(),2);
  await dial(frame,"A nach B",20);await dial(frame,"B nach A",20);
  assert.match(await read(),/A 198 · B 102/);
  await page.emulateMedia({reducedMotion:"reduce"});await next();
  assert.match(await read(),/A 102 · B 198/);
  await press("Festhalten");await next();await press("Festhalten");
  assert.equal(await pins.count(),3);
  assert.match(await pins.nth(0).innerText(),/Abend 1.*20 %.*10 %/);
  await press("Rückgängig");await dial(frame,"A nach B",0);await dial(frame,"B nach A",0);await next();
  assert.match(await read(),/A 102 · B 198.*gleich/);
  await press("Eintrag 2 entfernen");assert.equal(await pins.count(),2);
  await snap("buch");await bounds();
  await press("Zurücksetzen");assert.match(await read(),/A 240 · B 60/);
  assert.equal(await pins.count(),0);assert.ok(await button("Rückgängig").isDisabled());
}
