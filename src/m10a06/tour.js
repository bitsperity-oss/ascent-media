import { attempt,proceed,worksheet } from "../../tools/math/worksheet.js";
export default async function(ctx){
  const {frame,assert,snap,bounds}=ctx;
  const cells=frame.locator(".ledger input");
  for(const [i,v] of ["10","510","500","10","520"].entries())await cells.nth(i).fill(v);
  await attempt(frame,{q:"1,02",total:20});
  assert.match(await frame.locator(".ledger-note").innerText(),/Anfang im zweiten/);
  await cells.nth(2).fill("510");await attempt(frame,{total:"20,20"});
  assert.match(await frame.locator(".ledger-note").innerText(),/Zins im Jahr 2/);
  await cells.nth(3).fill("510*0,02");await cells.nth(4).fill("520,20");
  await attempt(frame,{});await bounds();await snap("konto");await proceed(frame);
  await worksheet(ctx,[{mistake:{paid:"520,20",cent:"0,20",source:"rate"},answer:{paid:520,cent:20,source:"extra"}},
    {mistake:{rule:"500*0,02^n",exact:"530,60",display:"530,61"},answer:{rule:"K(n)=500*1,02^n",exact:"530,604",display:"530,60"}}]);
}
