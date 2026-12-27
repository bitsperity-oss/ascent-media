export default async function({frame,size,snap,assert}) {
  const count=async()=> (await frame.locator(".counts").innerText()).replace(/\s/g,"");
  const bowls=frame.locator(".bowl");
  const choose=b=>size==="phone" ? b.tap() : b.click();
  await choose(bowls.last());
  await choose(frame.locator('[title="Einen mehr"]'));
  await snap("zwei");
  await choose(bowls.first());
  assert.equal(await count(),"6+5+4=15");
  await choose(frame.locator('[title="Rückgängig"]'));
  assert.equal(await count(),"4+5+6=15");
  await choose(bowls.last());
  await choose(bowls.first());
  assert.equal(await count(),"5+5+5=15");
  await frame.waitForTimeout(500);
  await snap("mitte");
  await choose(frame.locator('[title="Ausgangslage"]'));
  assert.equal(await count(),"4+5+6=15");
}
