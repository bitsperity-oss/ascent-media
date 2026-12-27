export default async function({assert,frame,snap,bounds,page}){
  const turn=frame.getByRole("slider",{name:"Drehung"});
  const slide=frame.getByRole("slider",{name:"Versatz"});
  await turn.press("End");await slide.press("Home");
  await frame.getByRole("button",{name:"Spiegeln",exact:true}).click();
  await page.emulateMedia({reducedMotion:"reduce"});
  assert.match(await frame.locator(".remark").innerText(),/Gespiegelt bei 360°.*10 Schritte nach links/);
  await snap("west");
  await slide.press("End");await turn.press("Home");
  await frame.getByRole("button",{name:"Zurückspiegeln"}).click();
  assert.match(await frame.locator(".remark").innerText(),/Original bei 0°.*nach rechts/);
  await snap("ost");
  await frame.getByRole("button",{name:"Zurücksetzen"}).click();
  assert.equal(await turn.inputValue(),"2");
  await bounds();
}
