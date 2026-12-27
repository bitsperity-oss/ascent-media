import { attempt,proceed } from "../../tools/math/worksheet.js";
export default async function({frame,assert,snap,bounds}){
  const scale=frame.getByRole("slider"), note=frame.locator(".result:visible");
  await attempt(frame,{count:15});
  assert.match(await note.innerText(),/Rand/);
  await scale.press("Home");
  await attempt(frame,{count:540});
  assert.match(await note.innerText(),/größere/);
  for(let i=0;i<5;i++)await scale.press("ArrowRight");
  await attempt(frame,{count:"5*3"});
  await snap("platten");
  await proceed(frame);
  await attempt(frame,{a:12,b:6,why:"even"});
  assert.equal(await frame.locator("[data-check=retry]").count(),1);
  await attempt(frame,{why:"cut"});
  await bounds();
  await snap("rest");
}
