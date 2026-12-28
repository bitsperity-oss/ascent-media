import { attempt,proceed } from "../../tools/math/worksheet.js";
export default async function({frame,assert,snap,bounds}){
  const range=frame.getByRole("slider");
  await range.press("Home");
  await attempt(frame,{area:5,same:"no"});
  assert.match(await frame.locator(".result:visible").innerText(),/Drehung/);
  await range.press("ArrowRight");
  await attempt(frame,{area:"2*4",same:"yes"});
  assert.equal(await frame.locator("[data-check=retry]").count(),1);
  await attempt(frame,{same:"no"});
  await proceed(frame);
  for(let i=0;i<3;i++)await range.press("ArrowLeft");
  await attempt(frame,{area:16,sum:8});
  assert.match(await frame.locator(".result:visible").innerText(),/Selbstständig gezeigt/);
  const result=frame.locator(".workpad:visible .result");
  // The new length started unaided. This same length has now shown
  // every possible rectangular area, including the next arrangement.
  assert.match(await result.innerText(),/3 · 5 = 15/);
  assert.equal(await frame.locator(".path [aria-current=true]").getAttribute("data-done"),"solo");
  await snap("quadrat");
  await range.press("ArrowRight");
  assert.ok(await result.isHidden());
  assert.equal(await frame.locator(".path [aria-current=true]").getAttribute("data-done"),null);
  await attempt(frame,{area:15,sum:8});
  assert.match(await result.innerText(),/Mit Hilfe gezeigt/);
  assert.equal(await frame.locator(".path [aria-current=true]").getAttribute("data-done"),"assisted");
  await bounds();
  await snap("gegenbeispiel");
}
