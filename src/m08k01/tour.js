import { dial } from "../../tools/math/scale.js";
export default async function({assert,frame,size,bounds,snap}){
  const note=frame.locator(".remark"),c=frame.locator("canvas");
  const click=name=>frame.getByRole("button",{name,exact:true}).click();
  const pause=frame.getByRole("button",{name:"Pause"});
  if(await pause.count())await pause.click();
  await click("Auffalten");
  assert.match(await note.innerText(),/sieben/);
  await click("Von oben");await snap("netz");
  await click("Haus schließen");
  assert.match(await note.innerText(),/verdeckt/);
  await click("Schräg ansehen");
  await dial(frame,"Faltung",70);
  assert.match(await note.innerText(),/Vier Wände/);
  await snap("giebel");
  await c.scrollIntoViewIfNeeded();
  const b=await c.boundingBox(),opts={position:{x:b.width/2,y:b.height/2}};
  if(size==="phone")await c.tap(opts);else await c.click(opts);
  assert.match(await note.innerText(),/Abdrücke/);
  await dial(frame,"Blickrichtung",180);
  await snap("fenster");await bounds();
  await click("Zurücksetzen");assert.match(await note.innerText(),/First/);
}
