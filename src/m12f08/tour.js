import { worksheet,attempt,proceed } from "../../tools/math/worksheet.js";
export default async function(ctx){
  const {frame,assert,snap,bounds}=ctx;
  await worksheet(ctx,[{mistake:{cut:1,area:"3/2",net:"5/2"},answer:{cut:0,area:"5/2",net:"3/2"}}]);
  await proceed(frame);
  const a=frame.locator(".spot-map button");
  for(let i=0;i<3;i++)await a.nth(i).click();
  await attempt(frame,{H:"x²/2-x³/3",why:"factor"});
  assert.match(await frame.locator(".result:visible").innerText(),/Gerade ist negativ/);
  await a.nth(0).click();await a.nth(2).press("Space");
  await attempt(frame,{H:"x²/2-x³/3",why:"factor"});
  await bounds();await snap("zeichen");await proceed(frame);
  const inputs=frame.locator(".ledger input");
  for(const [i,n] of ["5/6","5/6","1/6","1/6","-5/6","5/6"].entries())await inputs.nth(i).fill(n);
  await attempt(frame,{});
  assert.match(await frame.locator(".ledger-note").innerText(),/Vorzeichen/);
  await inputs.first().fill("-5/6");await attempt(frame,{});await bounds();await snap("blatt");
  await proceed(frame);
  await worksheet(ctx,[{mistake:{net:"-3/2",area:"3/2",loss:"1/6",reason:"small"},answer:{net:"-9/6",area:"11/6",loss:"1/3",reason:"cancel"}}]);
}
