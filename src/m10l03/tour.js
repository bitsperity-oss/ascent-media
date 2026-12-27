import { attempt } from "../../tools/math/worksheet.js";
export default async function({assert,frame,page,snap,bounds}){
  const read=()=>frame.locator(".illustration canvas").getAttribute("aria-label");
  await frame.getByRole("button",{name:"Hinweis"}).click();
  assert.match(await read(),/verdeckt/);
  await attempt(frame,{step:4,add:16,factor:"1,5",mul:16});
  await attempt(frame,{mul:17});
  assert.match(await read(),/verdeckt/);
  assert.doesNotMatch(await frame.locator("main").innerText(),/15 ±/);
  assert.equal(await frame.getByRole("button",{name:"Lösung vergleichen"}).count(),0);
  await attempt(frame,{mul:"12*1,5"});
  assert.match(await read(),/15 Quadratzentimetern/);
  assert.match(await frame.locator(".result").innerText(),/15 ±/);
  await page.emulateMedia({reducedMotion:"reduce"});
  await frame.locator(".illustration").scrollIntoViewIfNeeded();
  await snap("kontrolle");
  await frame.locator('[name$="-add"]').fill("21");
  assert.match(await read(),/verdeckt/);
  assert.ok(await frame.locator(".result").isHidden());
  await attempt(frame,{add:"12+4"});await bounds();
}
