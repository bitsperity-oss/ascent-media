import {attempt,proceed} from "../../tools/math/worksheet.js";
export default async function({frame,snap,assert,size}) {
  await attempt(frame,{k:"3",sum:"16",rest:"0",judge:"true"});
  assert.ok(await frame.locator('[data-check=retry]').count()>=2);
  await attempt(frame,size==="desktop"?{k:"3",sum:"18",rest:"2",judge:"false"}:{k:"−4",sum:"−10",rest:"2",judge:"false"});
  await proceed(frame);
  for(const id of ["center","five","pair","finish"]) await frame.locator('[data-card="'+id+'"]').click();
  await attempt(frame,{});
  await proceed(frame);
  await attempt(frame,{r:2,scope:"b"});
  await snap("waage");
  assert.equal(await frame.locator(".path [data-done]").count(),3);
}
