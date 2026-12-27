import { nextCase } from "../../tools/math/next-case.js";
import { attempt } from "../../tools/math/worksheet.js";
const initial=async function({assert,frame,snap,bounds}){
  await attempt(frame,{difference:2});
  assert.match(await frame.locator(".result:visible").innerText(),/Endstand/);
  const c=frame.locator(".scale-height"),b=await c.boundingBox();
  await c.click({position:{x:b.width*.54,y:b.height*140/400}});
  await attempt(frame,{difference:"-2"});
  assert.equal(await frame.locator("[data-check=retry]").count(),1);
  await attempt(frame,{difference:"−0,5−(−2,5)"});
  await frame.locator(".illustration").scrollIntoViewIfNeeded();
  await snap("anstieg");
  await bounds();
}

export default nextCase(initial,{
  "mistake": {
    "change": "-0,5",
    "up": 3.5
  },
  "answer": {
    "change": "−2−1,5",
    "up": 2
  }
});
