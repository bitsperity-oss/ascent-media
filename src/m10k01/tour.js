export default async function({assert,page,frame,bounds,size,snap}){
  const button=name=>frame.getByRole("button",{name,exact:true});
  const read=()=>frame.locator(".readings").innerText(),c=frame.locator("canvas");
  await page.emulateMedia({reducedMotion:"reduce"});
  await button("Zurücksetzen").click();
  await button("1 s weiter").click();
  await c.focus();await c.press("Home");await button("1 s weiter").click();
  assert.match(await read(),/0 · 1 · 1$/);
  await c.scrollIntoViewIfNeeded();
  const r=await c.boundingBox(),position={x:r.width*505/760,y:r.height*29/400};
  if(size==="phone")await c.tap({position});else await c.click({position});
  assert.match(await read(),/Strom 2/);
  await button("1 s weiter").click();
  await c.press("ArrowLeft");
  for(let i=0;i<5;i++)await button("1 s weiter").click();
  assert.match(await read(),/Acht Sekunden.*0 · 1 · 1 · 3 · 4,75.*11,75/);
  await snap("spur");await bounds();
  await button("Neuer Lauf").click();
  assert.match(await read(),/Strom 1,75/);
  await button("Pause").click();await button("Zurücksetzen").click();
  assert.match(await read(),/Strom 1 m.* · 0$/);
}
