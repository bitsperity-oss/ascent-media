import { pauseAmbient } from "../../tools/math/pause.js";
export default async function({assert,frame,size,page,bounds,snap}){
  const c=frame.locator("canvas"),read=frame.locator("output");
  const button=name=>frame.getByRole("button",{name});
  await pauseAmbient(frame);
  assert.match(await read.innerText(),/86 %.*55 %/);
  await c.focus();await c.press("Home");
  assert.match(await read.innerText(),/0 %.*Achse/);
  await c.press("ArrowUp");await c.press("ArrowRight");
  assert.match(await read.innerText(),/10 %/);
  await button(/Zapfen/).click();
  await button(/Drehsinn/).click();
  await button(/Eine Runde/).click();
  await button(/Papier/).click();
  const r=await c.boundingBox();
  const position={x:r.width*211/920,y:r.height*51/460};
  if(size==="phone")await c.tap({position});else await c.click({position});
  assert.match(await read.innerText(),/10 %.*(99|100) %/);
  await page.emulateMedia({reducedMotion:"reduce"});
  for(let k=0;k<8;k++)await button("Schritt").click();
  await snap("wechsel");await bounds();
  await button("Zurücksetzen").click();
  assert.match(await read.innerText(),/86 %.*55 %/);
  assert.equal(await button("Bewegen").count(),1);
  await bounds();
}
