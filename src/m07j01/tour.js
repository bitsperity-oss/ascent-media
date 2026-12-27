export default async function({assert,page,frame,bounds,snap}){
  const control=frame.getByRole("slider",{name:"Messort"});
  const msg=()=>frame.locator(".remark").innerText();
  assert.match(await msg(),/33 Portionen/);
  const c=frame.locator("canvas[role=img]");
  const rect=await c.boundingBox();
  await c.click({position:{x:rect.width*.12,y:rect.height*.74}});
  assert.equal(await control.inputValue(),"1");
  await control.press("Home");assert.match(await msg(),/0 Portionen/);
  await page.emulateMedia({reducedMotion:"reduce"});
  await snap("trocken");
  await control.press("End");assert.match(await msg(),/Im Freien/);
  await control.press("PageDown");
  await snap("regen");
  await frame.getByRole("button",{name:"Zurücksetzen"}).click();
  assert.match(await msg(),/33 Portionen/);await bounds();
}
