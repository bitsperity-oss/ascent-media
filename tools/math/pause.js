// Free instruments start still with reduced motion. Check the actual
// control in both cases before testing the same work at rest.
import assert from "node:assert/strict";
export async function pauseAmbient(frame,resume="Bewegen"){
  const calm=await frame.evaluate(()=>matchMedia("(prefers-reduced-motion: reduce)").matches);
  const pause=frame.getByRole("button",{name:"Pause",exact:true});
  if(!calm)await pause.click();
  assert.equal(await pause.count(),0);
  assert.equal(await frame.getByRole("button",{name:resume,exact:true}).count(),1);
}
