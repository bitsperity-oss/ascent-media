export default async function({assert,page,frame,bounds,size,snap}){
  const c=frame.locator("canvas"),read=frame.locator("output");
  const button=name=>frame.getByRole("button",{name});
  assert.match(await read.innerText(),/8 Lagen/);
  await button(/An y = x/).click();
  assert.match(await read.innerText(),/2 Lagen/);
  await button(/Halbe Drehung/).click();
  assert.match(await read.innerText(),/4 Lagen/);
  await button(/An der y-Achse/).click();
  assert.match(await read.innerText(),/4 Lagen/);
  await button("Leeren").click();
  await c.scrollIntoViewIfNeeded();
  const r=await c.boundingBox();
  if(size==="phone")await c.tap({position:{x:r.width*.63,y:r.height*.31}});
  else{
    await page.mouse.move(r.x+r.width*.51,r.y+r.height*.54);
    await page.mouse.down();
    await page.mouse.move(r.x+r.width*.71,r.y+r.height*.69,{steps:9});
    await page.mouse.up();
  }
  assert.equal(await button("Rückgängig").isEnabled(),true);
  await button("Rückgängig").click();await button("Wiederherstellen").click();
  await button("Leeren").click();
  await c.press("Space");await c.press("Shift+ArrowDown");
  await c.press("Space");
  assert.match(await read.innerText(),/2 verschiedene Positionen/);
  await bounds();await snap("auf-achse");
  await button("Zurücksetzen").click();
  assert.match(await read.innerText(),/8 Lagen/);
  await bounds();
}
