import { attempt,proceed,worksheet } from "../../tools/math/worksheet.js";
export default async function(ctx){
  const {frame,snap,bounds,assert}=ctx;
  const calc=frame.getByLabel("Eigene Rechnung"),out=frame.locator(".calc-strip output");
  await calc.fill("1/0");await calc.press("Enter");
  assert.match(await out.innerText(),/Division/);
  await calc.fill("(1+1/10000)^10000");await frame.getByRole("button",{name:"Berechnen"}).click();
  assert.match(await out.innerText(),/2,71814/);
  const fields=frame.locator(".ledger input");
  for(const [i,n] of ["11/10","2,5937","1,01","2,7048","1.0001","2,7183"].entries())await fields.nth(i).fill(n);
  await attempt(frame,{});assert.match(await frame.locator(".ledger-note").innerText(),/vier/);await snap("verwechslung");
  await fields.last().fill("2,7181");await attempt(frame,{});await bounds();await snap("ringe");await proceed(frame);
  await worksheet(ctx,[{mistake:{places:4,rounded:"2,7181",why:"yes"},answer:{places:3,rounded:"2718/1000",why:"no"}}]);
  await frame.getByRole("button",{name:"Zurück",exact:true}).click();
  assert.equal(await calc.inputValue(),"(1+1/10000)^10000");await proceed(frame);
}
