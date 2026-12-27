import { attempt,proceed } from "../../tools/math/worksheet.js";
export default async function({assert,frame,snap,bounds}){
  await attempt(frame,{larger:"a",parts:11});
  assert.equal(await frame.locator("[data-check=retry]").count(),2);
  await attempt(frame,{larger:"b",parts:48});
  await proceed(frame);
  const marker=frame.getByRole("slider");
  for(let i=0;i<3;i++)await marker.press("ArrowRight");
  await attempt(frame,{gap:"1/24"});
  assert.match(await frame.locator(".result:visible").innerText(),/Drittel/);
  await marker.press("ArrowRight");
  await attempt(frame,{gap:"2/48"});
  await bounds();
  await frame.locator(".illustration").scrollIntoViewIfNeeded();
  await snap("marke");
}
