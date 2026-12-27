import { worksheet,attempt,proceed } from "../../tools/math/worksheet.js";

export default async function(ctx){
  const {frame,size,snap,assert,bounds}=ctx;
  await worksheet(ctx,[{mistake:{zero:"0|0",logic:"yes"},answer:{zero:"1|0",logic:"origin"}}]);
  await proceed(frame);
  await attempt(frame,{u:"1/2|−2",v:"1,5|1",left:"3|-1",right:"4|-1",law:"never"});
  const panel=frame.locator(".workpad:visible");
  assert.match(await panel.locator(".result").innerText(),/Selbstständig/);
  const x=panel.locator('[name$="-u"]');
  await x.fill(size==="phone"?"0|0":"-1/2|0");
  assert.ok(await panel.locator(".result").isHidden());
  assert.equal(await panel.locator("[data-check=ok]").count(),2);
  await attempt(frame,{});
  assert.equal(await panel.locator("[data-check=retry]").count(),2);
  await attempt(frame,size==="phone"?{left:"5/2|1",right:"3,5|1"}:{left:"2|1",right:"3|1"});
  assert.match(await panel.locator(".result").innerText(),/Mit Hilfe gezeigt/);
  await bounds();await snap("eigene");await proceed(frame);
  await worksheet(ctx,[{mistake:{negative:"-1|0",opp:"-1|0",conclusion:"iff"},answer:{negative:"1|0",opp:"-1|0",conclusion:"must"}}]);
}
