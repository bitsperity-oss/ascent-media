import { attempt } from "../../tools/math/worksheet.js";
export default async function({frame,assert,snap,bounds}){
  await attempt(frame,{time:6,white:3,red:2});
  assert.match(await frame.locator(".field-note").first().innerText(),/Vielfachen/);
  await attempt(frame,{time:72,white:6,red:4});
  assert.match(await frame.locator(".field-note").first().innerText(),/früheren/);
  await attempt(frame,{time:"3*12",white:3,red:2});
  await frame.locator(".result:visible").waitFor();
  await frame.locator(".illustration").scrollIntoViewIfNeeded();
  await frame.page().emulateMedia({reducedMotion:"reduce"});
  await frame.locator(".illustration button").waitFor({state:"hidden"});
  await bounds();
  await snap("zeit");
}
