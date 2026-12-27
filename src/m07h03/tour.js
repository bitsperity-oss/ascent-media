import { attempt,proceed } from "../../tools/math/worksheet.js";
export default async function({assert,frame,snap,bounds}){
  const handle=frame.getByRole("slider",{name:"Steg B"});
  const result=frame.locator(".workpad:visible .result");
  await attempt(frame,{other:122,why:"back"});
  assert.match(await result.innerText(),/74°/);
  await handle.press("End");
  for(let i=0;i<10;i++)await handle.press("ArrowLeft");
  await attempt(frame,{other:58,why:"forward"});
  assert.equal(await frame.locator("[data-check=retry]").count(),2);
  await attempt(frame,{other:"180-58",why:"back"});
  await proceed(frame);
  await handle.press("Home");
  for(let i=0;i<12;i++)await handle.press("ArrowRight");
  await attempt(frame,{other:121,why:"back"});
  assert.match(await result.innerText(),/Selbstständig gezeigt/);
  await frame.locator(".illustration").scrollIntoViewIfNeeded();
  await snap("neigung");
  await bounds();
}
