import { nextCase } from "../../tools/math/next-case.js";
import { attempt } from "../../tools/math/worksheet.js";
const initial=async function({frame,assert,snap,bounds}){
  await attempt(frame,{time:6,white:3,red:2});
  assert.match(await frame.locator(".field-note").first().innerText(),/Vielfachen/);
  await attempt(frame,{time:72,white:6,red:4});
  assert.match(await frame.locator(".field-note").first().innerText(),/früheren/);
  await attempt(frame,{time:"3*12",white:3,red:2});
  await frame.locator(".result:visible").waitFor();
  await frame.locator(".illustration").scrollIntoViewIfNeeded();
  await frame.page().emulateMedia({reducedMotion:"reduce"});
  await frame.getByRole("button",{name:"Noch einmal ansehen"}).waitFor({state:"hidden"});
  await frame.getByRole("button",{name:"Bildlupe öffnen"}).waitFor();
  await bounds();
  await snap("zeit");
}

export default nextCase(initial,{
  "mistake": {
    "t": 112,
    "count": 14
  },
  "answer": {
    "t": "4*14",
    "count": 7
  }
});
