import { attempt,proceed,worksheet } from "../../tools/math/worksheet.js";
export default async function(ctx){
  const {assert,page,frame,bounds,snap,size}=ctx;
  for(let i=0;i<2;i++){
    const answer={formula:i?"2*x*x":"4x²",mid:4,end:i?8:16};
    await attempt(frame,answer);
    assert.match(await frame.locator(".result.issue:visible").innerText(),/erste|links/);
    const c=frame.locator(".spot-map canvas");await c.scrollIntoViewIfNeeded();
    const r=await c.boundingBox();
    if(size==="phone")for(const x of [217,543])await page.touchscreen.tap(r.x+r.width*x/760,r.y+r.height*147/329);
    else for(const b of await frame.locator(".spot-map button").all())await b.press("Enter");
    await attempt(frame,{...answer,formula:i?"4x²":"2x²"});
    assert.ok(await frame.locator(".workpad:visible [data-check=retry]").count());
    await attempt(frame,answer);await page.waitForTimeout(650);
    await bounds();await snap("weg"+i);await proceed(frame);
  }
  await worksheet(ctx,[{mistake:{gf:-4,fg:-2,equal:"some"},answer:{gf:4,fg:2,equal:"zero"}}]);
}
