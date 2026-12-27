import { dial } from "../../tools/math/scale.js";
export default async function({assert,page,frame,bounds,size,snap}){
  const c=frame.locator("canvas"),read=frame.locator("output");
  const button=name=>frame.getByRole("button",{name,exact:true});
  assert.match(await read.innerText(),/1 Spur/);
  const before=await read.innerText();
  await dial(frame,"Blickrichtung",115);
  assert.equal(await read.innerText(),before);
  await snap("gedreht");
  await button("Leeren").click();
  await c.scrollIntoViewIfNeeded();
  const r=await c.boundingBox();
  if(size==="phone")await c.tap({position:{x:r.width*.54,y:r.height*.55}});
  else{
    await page.mouse.move(r.x+r.width*.45,r.y+r.height*.46);
    await page.mouse.down();await page.mouse.move(r.x+r.width*.68,r.y+r.height*.61,{steps:20});await page.mouse.up();
  }
  assert.match(await read.innerText(),/1 Spur/);
  await button("Rückgängig").click();assert.match(await read.innerText(),/0 Spuren/);
  await button("Wiederherstellen").click();assert.match(await read.innerText(),/1 Spur/);
  await button("Leeren").click();
  await button("Ebene · xy").click();
  await dial(frame,"Lage der Zeichenfläche",20);
  assert.match(await read.innerText(),/\(3 \| 2 \| 2,5\)/);
  await c.press("Space");await c.press("Shift+ArrowUp");await c.press("ArrowRight");await c.press("+");await c.press("Space");
  assert.match(await read.innerText(),/\(3,2 \| 3 \| 2,7\) · 1 Spur/);
  await button("Schatten").click();
  assert.doesNotMatch(await c.getAttribute("aria-label"),/Projektionen/);
  await button("Schatten").click();
  assert.match(await c.getAttribute("aria-label"),/yz \(0 \| 3 \| 2,7\)/);
  await bounds();await snap("eigene");await button("Zurücksetzen").click();
  assert.equal(await read.innerText(),before);
}
