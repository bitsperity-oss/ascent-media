export default async function({assert,frame,snap,bounds}){
  const btn=name=>frame.getByRole("button",{name,exact:true});
  const input=frame.getByLabel("Bruchteil"),zoom=frame.getByLabel("Zoom");
  const remark=frame.locator(".remark"),alert=frame.locator(".isle-alert");
  await frame.locator(".isle-lake").click();
  assert.match(await remark.innerText(),/150 m/);
  for(const [x,pattern] of [["1/0",/null/],["1",/unter 1/]]){
    await input.fill(x);await input.press("Enter");
    assert.match(await alert.innerText(),pattern);
  }
  await input.fill("1/3");await input.press("Enter");
  assert.match(await remark.innerText(),/50\/3 m/);
  await btn("Letzte Insel entfernen").click();
  await input.fill("1/10");
  for(let i=0;i<5;i++)await btn("Insel setzen").press("Enter");
  assert.match(await remark.innerText(),/verschmelzen/);
  await new Promise(resolve=>setTimeout(resolve,630));
  await snap("nebel");
  await zoom.press("End");
  assert.equal(await zoom.inputValue(),"1");
  assert.match(await remark.innerText(),/Anschlag/);
  await snap("zoom");
  await bounds();await btn("Zurücksetzen").click();
  assert.match(await remark.innerText(),/100 m/);
  assert.equal(await zoom.inputValue(),"0");
  assert.ok(await btn("Letzte Insel entfernen").isDisabled());
}
