import { attempt,proceed,worksheet } from "../../tools/math/worksheet.js";
import { drag } from "../../tools/math/drag.js";
import { histScale } from "../../shared/math/view/histogram.js";

export default async function(ctx){
  const {frame,assert,snap,bounds}=ctx;
  await worksheet(ctx,[{mistake:{miss:6,paths:1,mass:"0,8^6*0,2^4"},answer:{miss:4,paths:210,mass:"210*0,8^6*0,2^4"}}]);
  await proceed(frame);
  const fields=frame.locator(".ledger input");
  for(const [i,t] of ["0,088080","0,201327","0,301990","10*0.8^9*0.2","0,8"].entries())
    await fields.nth(i).fill(t);
  await attempt(frame,{sum:"seven"});
  assert.match(await frame.locator(".ledger-note").innerText(),/k = 10/);
  await fields.last().fill("0,8^10");await attempt(frame,{sum:"seven"});
  await bounds();await snap("tabelle");await proceed(frame);
  const pos=k=>[histScale(10,{view:[83,64,625,181]}).x(k),334];
  for(const k of [7,5,6]){
    const slider=frame.getByRole("slider",{name:"Untergrenze a"});
    await drag(ctx,pos(Number(await slider.inputValue())),pos(k));
    assert.equal(await slider.inputValue(),String(k));
    await attempt(frame,{low:"96,72",high:"87,91",why:"limit"});
    assert.match(await frame.locator(".result:visible").innerText(),k===7?/weniger/:k===5?/enger/:/gezeigt/);
  }
  await frame.locator(".illustration").scrollIntoViewIfNeeded();
  await bounds();await snap("grenze");await proceed(frame);
  await worksheet(ctx,[{mistake:{b6:6,b7:7,claim:"p"},answer:{b6:5,b7:6,claim:"rate"}}]);
}
