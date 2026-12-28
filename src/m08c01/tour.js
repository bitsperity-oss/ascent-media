import { dial } from "../../tools/math/scale.js";
import { pauseAmbient } from "../../tools/math/pause.js";
export default async function({assert,frame,snap,bounds}){
  const c=frame.locator(".remark"),canvas=frame.locator("canvas");
  assert.match(await c.innerText(),/300 m. Höhe 40 m/);
  await canvas.scrollIntoViewIfNeeded();
  const b=await canvas.boundingBox();
  await canvas.click({position:{x:b.width*387/760,y:b.height*98/560}});
  assert.match(await c.innerText(),/200 m. Höhe 80 m/);
  await pauseAmbient(frame);
  await snap("gipfel");
  await canvas.click({position:{x:b.width*230.5/760,y:b.height*405/560}});
  assert.match(await c.innerText(),/100 m. Höhe 40 m/);
  await dial(frame,"Weg",80);
  assert.match(await c.innerText(),/400 m. Höhe 0 m/);
  await snap("tal");
  await frame.getByRole("button",{name:"Zurücksetzen"}).click();
  assert.match(await c.innerText(),/300 m. Höhe 40 m/);
  await bounds();
}
