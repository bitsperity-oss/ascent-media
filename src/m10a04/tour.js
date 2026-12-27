import { attempt,proceed,worksheet } from "../../tools/math/worksheet.js";
import { dial } from "../../tools/math/scale.js";
export default async function(ctx){
  const {frame,assert,snap}=ctx;
  for(const [t,v] of [[3,12],[6,18],[9,24]])await dial(frame,"Tag "+t,v);
  await attempt(frame,{n:3});
  assert.match(await frame.locator(".issue").innerText(),/Tag 6/);
  await dial(frame,"Tag 6",24);await dial(frame,"Tag 9",48);await attempt(frame,{n:3});
  await frame.locator(".illustration").scrollIntoViewIfNeeded();
  await snap("punkte");await proceed(frame);
  await worksheet(ctx,[{mistake:{rule:"6*2^t",area:384,reason:"t"},
    answer:{rule:ctx.size==="phone"?"6*2^(t/3)":"A(t)=6·8^(t/9)",area:24,reason:"divide"}},
    {mistake:{half:9,why:"same"},answer:{half:"sqrt(72)",why:"more"}}]);
}
