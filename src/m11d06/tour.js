import { worksheet,proceed,attempt } from "../../tools/math/worksheet.js";
export default async function(ctx){
  const {frame,size,snap,assert,bounds}=ctx;
  await worksheet(ctx,[{mistake:{f:"12x²-4x+sin(x)",g:"3sin x"},answer:{f:size==="desktop"?"4x(3x-1)+cos(x)":"12x²-4x+cos x",g:"-sin(x)*3"}}]);
  await proceed(frame);
  const fields=frame.locator(".ledger input");
  for(const [i,v] of ["1","0","6π²-2π","-3"].entries())await fields.nth(i).fill(v);
  await attempt(frame,{flat:"b"});
  assert.match(await frame.locator(".ledger-note").innerText(),/Nenner/);
  await fields.nth(2).fill(size==="desktop"?"π*(3π−2)":"12*(pi/2)^2-4*(pi/2)");
  await attempt(frame,{flat:"b"});await bounds();await snap("tabelle");await proceed(frame);
  await worksheet(ctx,[{mistake:{why:"hold"},answer:{why:"pass"}}]);
}
