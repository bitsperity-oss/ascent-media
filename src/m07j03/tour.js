import { attempt,proceed } from "../../tools/math/worksheet.js";
export default async function({assert,page,frame,bounds,snap,size}){
  await attempt(frame,{a:3,b:5,claim:"b"});
  assert.equal(await frame.locator("[data-check=retry]").count(),3);
  await page.emulateMedia({reducedMotion:"reduce"});
  await attempt(frame,{a:60,b:50,claim:"a"});
  await frame.locator(".illustration").scrollIntoViewIfNeeded();
  await snap("anteil");await proceed(frame);
  await attempt(frame,{amount:"10",why:"height"});
  assert.match(await frame.locator(".result:visible").innerText(),/größer/);
  if(size==="phone")await frame.getByRole("slider",{name:"A je Regentag"}).press("Home");
  else await frame.getByRole("slider",{name:"B je Regentag"}).press("End");
  await attempt(frame,{amount:size==="phone"?"5·2":"50",why:"height"});
  assert.match(await frame.locator(".result:visible").innerText(),/gezeigt/);
  await bounds();await snap("mehr");
}
