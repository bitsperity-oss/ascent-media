export default async function({assert,frame,snap,bounds}){
  const text=frame.locator(".remark");
  const button=name=>frame.getByRole("button",{name});
  assert.match(await text.innerText(),/AB.*eine Spur/);
  await button("Farben tauschen").click();
  assert.match(await text.innerText(),/BA.*2 Spuren/);
  await button("Zweiter Kiesel B").press("Space");
  await button("Farben tauschen").click();
  assert.match(await text.innerText(),/BB.*3 Spuren/);
  for(const a of "ABC")for(const b of "ABC"){
    await button("Erster Kiesel "+a).click();
    await button("Zweiter Kiesel "+b).click();
  }
  assert.match(await text.innerText(),/CC.*9 Spuren/);await snap("see");
  await button("Wasser glätten").click();assert.match(await text.innerText(),/CC.*eine Spur/);
  await button("Zurücksetzen").click();assert.match(await text.innerText(),/AB.*eine Spur/);
  await bounds();
}
