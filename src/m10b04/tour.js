import { attempt,proceed,worksheet } from "../../tools/math/worksheet.js";
export default async function(ctx){
  const {frame,assert,snap,size}=ctx;
  await attempt(frame,{u:0,v:1,sum:1,product:0,reason:"many"});
  assert.match(await frame.locator(".workpad").first().innerText(),/positiv/);
  await attempt(frame,{u:2,v:2,sum:4,product:4,reason:"exact"});
  assert.match(await frame.locator(".result:visible").innerText(),/Summe und Produkt gleich/);
  await attempt(frame,size==="phone"?{u:1,v:1,sum:2,product:1}:{u:"1/2",v:8,sum:"17/2",product:4});
  await frame.locator(".illustration").scrollIntoViewIfNeeded();
  await snap("widerlegt");await proceed(frame);
  await worksheet(ctx,[{mistake:{hit:3,why:"same"},answer:{hit:"1,5",why:"equal"}}]);
}
