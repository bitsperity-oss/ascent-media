import { dial } from "../../tools/math/scale.js";
import { pauseAmbient } from "../../tools/math/pause.js";
export default async function({assert,frame,size,bounds,snap}){
  const note=frame.locator(".remark"),c=frame.locator("canvas");
  await frame.getByRole("button",{name:"Winkel messen"}).click();
  assert.match(await note.innerText(),/90°/);
  await dial(frame,"Kreisposition",180);
  assert.match(await note.innerText(),/Anleger A/);await snap("anleger");
  await dial(frame,"Kreisposition",360);
  assert.match(await note.innerText(),/Anleger B/);
  await c.scrollIntoViewIfNeeded();
  const b=await c.boundingBox(),opts={position:{x:b.width/2,y:b.height*.89}};
  if(size==="phone")await c.tap(opts);else await c.click(opts);
  assert.match(await note.innerText(),/gleich weit.*90°/);
  await frame.getByRole("button",{name:"Fächer ausblenden"}).click();
  await pauseAmbient(frame);
  await c.scrollIntoViewIfNeeded();await snap("wasser");await bounds();
  await frame.getByRole("button",{name:"Zurücksetzen"}).click();
  assert.match(await note.innerText(),/näher an B/);
}
