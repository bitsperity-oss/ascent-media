import { attempt,proceed,worksheet } from "../../tools/math/worksheet.js";
export default async function(ctx){
  const {assert,frame,snap,bounds}=ctx;
  const cells=frame.locator(".ledger input");
  for(const [i,v] of ["4","16","64"].entries())await cells.nth(i).fill(v);
  await attempt(frame,{any:32});
  assert.match(await frame.locator(".ledger-note").innerText(),/beide Plätze/);
  await cells.nth(1).fill("2*0,8*0,2*100");
  await attempt(frame,{any:32});
  assert.ok(await frame.locator("[data-check=retry]").count());
  await attempt(frame,{any:"100-4"});
  await bounds();await snap("verteilung");await proceed(frame);
  await worksheet(ctx,[{mistake:{seed:80,any:96,coupling:"same"},answer:{seed:80,any:80,coupling:"linked"}}]);
}
