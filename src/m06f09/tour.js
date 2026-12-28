import { attempt,proceed,worksheet } from "../../tools/math/worksheet.js";

export default async function(ctx){
  const {assert,page,frame,bounds,snap,size}=ctx;
  await attempt(frame,{way:"x = -2,5"});
  assert.match(await frame.locator(".workpad:visible").innerText(),/Startwert passt/);
  await attempt(frame,{way:size==="phone"?"-8=x+x-3":"2x-3=-8"});
  await proceed(frame);
  const answer={mid:-5,value:"-5/2"};
  await attempt(frame,answer);
  assert.match(await frame.locator(".result.issue:visible").innerText(),/Reihenfolge/);
  const c=frame.locator(".spot-map canvas");await c.scrollIntoViewIfNeeded();
  const r=await c.boundingBox();
  if(size==="phone")for(const x of [217,543])await page.touchscreen.tap(r.x+r.width*x/760,r.y+r.height*147/329);
  else for(const b of await frame.locator(".spot-map button").all())await b.press("Enter");
  await attempt(frame,{mid:-4,value:-1});
  assert.ok(await frame.locator(".workpad:visible [data-check=retry]").count());
  await attempt(frame,answer);await page.waitForTimeout(650);
  await bounds();await snap("rueckweg");await proceed(frame);
  await worksheet(ctx,[
    {mistake:{len:-8,ours:-5,fault:"both"},answer:{len:-5,ours:-8,fault:"order"}},
    {mistake:{other:"2x-3=-8",start:"-2,5"},answer:{other:"2*(x-3)=-8",start:-1}}
  ]);
}
