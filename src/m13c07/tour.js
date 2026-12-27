import { worksheet,attempt,proceed } from "../../tools/math/worksheet.js";
export default async function(ctx){
  const {frame,assert,snap,bounds}=ctx,inputs=frame.locator(".ledger input");
  for(const [i,v] of ["0","0","4","2"].entries())await inputs.nth(i).fill(v);
  await attempt(frame,{source:"both"});
  assert.match(await frame.locator(".ledger-note").innerText(),/r bei 0/);
  await inputs.first().fill("80/10");
  await attempt(frame,{source:"inside"});await bounds();await snap("leer");
  await proceed(frame);
  await worksheet(ctx,[
    {mistake:{d:"8-.1B",best:40,goal:"fast"},answer:{d:"8-B/5+B²/800",best:0,goal:"null"}},
    {mistake:{r60:"6",s60:"2",site:"b"},answer:{r60:2,s60:"3/2",site:"a"}},
    {answer:{opinion:"Die Abweichungen sind 0,2 bei s und 1,8 bei r. Nur s passt zur Grenze 0,3. Das beweist s nicht allgemein. Ich kontrolliere die Ansaat und wiederhole bei kleinem Bestand, weil dort die Differenz größer ist."},self:true}
  ]);
}
