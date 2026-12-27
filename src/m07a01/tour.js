export default async function({frame,assert,snap,bounds}){
  const button=name=>frame.getByRole("button",{name,exact:true});
  const say=frame.locator(".observation");
  await button("Geräusche").click();
  assert.equal(await button("Geräusche").getAttribute("aria-pressed"),"false");
  await button("Wasser an").click();
  await button("Pause").click();
  await button("Zurücksetzen").click();
  for(let i=0;i<12;i++)await button("Ein Schritt").click();
  await say.getByText("Beide schlagen an.",{exact:false}).or(say.filter({hasText:"12 s · Beide"})).first().waitFor();
  assert.match(await say.innerText(),/gemeinsam bei 12 s/);
  await snap("zusammen");
  await button("Rad B verringern").click();
  for(let i=0;i<3;i++)await button("Ein Schritt").click();
  await say.filter({hasText:"3 s · Beide"}).waitFor();
  await button("Rad A erhöhen").click();
  await button("Rad A erhöhen").click();
  await button("Rad B verringern").click();
  assert.equal(await button("Rad B verringern").isEnabled(),false);
  await button("Wasser an").click();
  await say.filter({hasText:"1 s ·"}).waitFor();
  await snap("bewegung");
  await button("Zurücksetzen").click();
  assert.deepEqual(await frame.locator(".parameter output").allTextContents(),["3 s","4 s"]);
  await bounds();
}
