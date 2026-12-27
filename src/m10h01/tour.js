export default async function({assert,frame,snap,bounds,page}){
  const button=name=>frame.getByRole("button",{name,exact:true});
  const text=frame.locator(".remark"),canvas=frame.locator(".harvest-art");
  assert.match(await text.innerText(),/1,25/);
  await button("Birnen").click();
  assert.equal(await button("Birnen").getAttribute("aria-pressed"),"true");
  await canvas.scrollIntoViewIfNeeded();
  const r=await canvas.boundingBox();
  await page.mouse.move(r.x+626*r.width/760,r.y+165*r.height/400);
  await page.mouse.down();
  await page.mouse.move(r.x+134*r.width/760,r.y+165*r.height/400,{steps:6});
  await page.mouse.up();
  assert.match(await text.innerText(),/gleichen sich/);
  for(let i=0;i<2;i++)await button("Von Schale 1 nehmen").press("Enter");
  assert.match(await text.innerText(),/keine einzige/);
  await snap("leer");
  for(let i=0;i<4;i++)await button("Auf Schale 1 legen").click();
  assert.ok(await button("Auf Schale 0 legen").isDisabled());
  await button("Zurücksetzen").click();
  assert.match(await text.innerText(),/1,25/);
  assert.equal(await canvas.count(),1);
  await bounds();
}
