export default async function({assert,page,size,frame,bounds,snap}){
  const field=frame.getByRole("button",{name:"Austrieb im Bild"}),info=frame.locator(".story");
  const button=name=>frame.getByRole("button",{name,exact:true});
  if(size==="phone")await field.tap();else await field.click();
  assert.match(await info.innerText(),/2 → 4 Wedel/);
  await frame.getByRole("button",{name:/Rhythmus/}).click();
  await button("Austrieb").click();
  await page.waitForTimeout(740);
  await bounds();await snap("aufrollen");
  await frame.getByRole("button",{name:/Licht/}).click();
  await frame.getByRole("button",{name:/Abstand/}).click();
  await page.emulateMedia({reducedMotion:"reduce"});
  await field.click();
  assert.equal(await field.isDisabled(),true);
  assert.match(await info.innerText(),/8 → 16/);
  await frame.getByRole("button",{name:/Zuwachs/}).click();
  await button("Austrieb").click();
  assert.match(await info.innerText(),/16 → 18/);
  await snap("licht");await bounds();
  await button("Rückgängig").click();assert.match(await info.innerText(),/16 Wedel/);
  await button("Zurücksetzen").click();
  assert.equal(await button("Rückgängig").isDisabled(),true);
  await button("Austrieb").click();
  assert.match(await info.innerText(),/2 → 4 Wedel/);
  await bounds();
}
