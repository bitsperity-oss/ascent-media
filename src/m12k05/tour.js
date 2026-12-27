import { attempt,proceed } from "../../tools/math/worksheet.js";
import { drag } from "../../tools/math/drag.js";
import { plane } from "../../shared/math/models/plane.js";
import { normal } from "../../shared/math/models/normal.js";

export default async function(ctx){
  const {assert,frame,snap,bounds}=ctx;
  const panel=frame.locator(".workpad:visible");
  const g=plane([28,52],[0,.225],[86,58,620,237]);
  const loc=(m,s,k=0)=>g.point(m+k*s,normal(m,s).height(m+k*s));
  await drag(ctx,loc(37,5),loc(40,5));
  await attempt(frame,{turn:37,peak:"a"});
  assert.match(await panel.locator(".result").innerText(),/Abstand/);
  await drag(ctx,loc(40,5,1),loc(40,3,1));
  await attempt(frame,{turn:37,peak:"a"});
  await bounds();await snap("glocke");await proceed(frame);
  await drag(ctx,[g.x(34),311],[g.x(37),311]);
  await drag(ctx,[g.x(43),366],[g.x(46),366]);
  await attempt(frame,{z1:1,z2:2,bound:"yes"});
  assert.ok(await panel.locator("[data-check=retry]").count()>=1);
  await attempt(frame,{z1:-1,z2:2,bound:"no"});
  await frame.locator(".illustration").scrollIntoViewIfNeeded();
  await bounds();await snap("band");await proceed(frame);
  const a=frame.getByRole("textbox",{name:"Untere z-Grenze"}),b=frame.getByRole("textbox",{name:"Obere z-Grenze"});
  const out=frame.locator(".calc-strip output");
  await a.fill("2");await b.fill("−1");await b.press("Enter");
  assert.match(await out.innerText(),/links/);
  await a.fill("(37-40)/3");await b.fill("(46-40)/3");
  await frame.getByRole("button",{name:"Fläche",exact:true}).click();
  assert.match(await out.innerText(),/0,8185946/);
  await snap("tabelle");await bounds();
  await attempt(frame,{a:"0,15866",b:"0,97725",area:"81,86",claim:"expect"});
  assert.match(await panel.locator(".result").innerText(),/gezeigt/);
}
