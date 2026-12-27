import { worksheet,attempt,proceed } from "../../tools/math/worksheet.js";
export default async function(ctx){
  const {assert,frame,page,snap,bounds}=ctx;
  const cells=frame.locator(".ledger input");
  for(const [i,x] of ["4/5","0,2",".1","0,9"].entries())await cells.nth(i).fill(x);
  await attempt(frame,{total:"rows"});
  assert.match(await frame.locator(".ledger-note").innerText(),/nach A · aus B/);
  await cells.nth(1).fill("1/10");await cells.nth(2).fill("0,2");
  await attempt(frame,{total:"columns"});await bounds();await snap("matrix");
  await proceed(frame);
  await worksheet(ctx,[{mistake:{a:270,b:30,why:"later"},answer:{a:"4*300/5",b:60,why:"empty"}},
    {mistake:{toB:60,toA:0,a:180,b:120},answer:{toB:48,toA:6,a:"240-48+6",b:102}}]);
  await page.emulateMedia({reducedMotion:"reduce"});
  await frame.locator(".illustration canvas").scrollIntoViewIfNeeded();
  await snap("beide");
}
