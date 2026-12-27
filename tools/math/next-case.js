import { attempt,proceed } from "./worksheet.js";

// Test an independent correct answer on the phone and a fresh correction
// on the desktop, even after the initial task has used an explanation.
export function nextCase(first,{mistake,answer}){
  return async ctx=>{
    const {frame,size,assert,snap,bounds}=ctx;
    await first(ctx);
    await proceed(frame);
    const panel=frame.locator(".workpad:visible");
    assert.equal(await frame.locator("header .lead:visible").count(),0);
    assert.equal(await panel.locator(".result:visible,.hint:visible,[data-check=ok]").count(),0);
    await bounds();
    await snap("neuer-fall");
    if(size==="desktop"){
      await attempt(frame,mistake);
      assert.ok(await panel.locator("[data-check=retry]").count()>0);
    }
    await attempt(frame,answer);
    assert.match(await panel.locator(".result").innerText(),size==="desktop"?/Mit Hilfe gezeigt/:/Selbstständig gezeigt/);
    await bounds();
    await snap("eigenstaendig");
  };
}
