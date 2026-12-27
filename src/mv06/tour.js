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
  await snap("quadrat");
  await range.press("ArrowRight");
  await attempt(frame,{area:15,sum:8});
  assert.match(await frame.locator(".result:visible").innerText(),/Selbstständig gezeigt/);
  await bounds();
  await snap("gegenbeispiel");
}
