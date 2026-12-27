import { attempt } from "../../tools/math/worksheet.js";
export default async function({assert,frame,snap,bounds}){
  const first=frame.getByRole("slider",{name:/A · Start/}),last=frame.getByRole("slider",{name:/B · Ende/});
  const result=frame.locator(".result");
  const valid={left:"yes",right:"yes",extra:3};
  await first.press("Home");
  await attempt(frame,valid);
  assert.match(await result.innerText(),/Beobachtung/);
  await first.press("ArrowRight");await first.press("ArrowRight");
  await last.press("End");
  await attempt(frame,valid);
  assert.match(await result.innerText(),/Bis zum Rand/);
  for(let i=0;i<3;i++)await last.press("ArrowLeft");
  await attempt(frame,{...valid,right:"no"});
  assert.equal(await frame.locator("[data-check=retry]").count(),1);
  await frame.locator(".illustration").scrollIntoViewIfNeeded();
  await snap("offen");
  await attempt(frame,valid);
  assert.match(await result.innerText(),/Mit Hilfe gezeigt/);
  await frame.locator(".illustration").scrollIntoViewIfNeeded();
  await snap("geschlossen");
  await bounds();
}
