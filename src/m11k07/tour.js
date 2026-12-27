import { attempt,worksheet,proceed } from "../../tools/math/worksheet.js";
import { dial } from "../../tools/math/scale.js";
export default async function(ctx){
  const {frame,bounds,assert,snap}=ctx;
  await worksheet(ctx,[{mistake:{duration:1,diff:6,factor:5,why:"straight"},answer:{duration:".5",diff:5,factor:20,why:"equal"}}]);await proceed(frame);
  for(const n of [100,102,101]){
    await dial(frame,"Streifenzahl",n);
    await attempt(frame,{now:"20/101",before:"0,2"});
    assert.match(await frame.locator(".result:visible").innerText(),n===100?/Gleichheit/:n===102?/kleinerer/:/gezeigt/);
  }
  await bounds();await snap("grenze");await proceed(frame);
  await worksheet(ctx,[
    {mistake:{step:3,count:80,values:80},answer:{step:2,count:120,values:121}},
    {mistake:{limit:"1/5"},answer:{limit:"20/120",advice:"Alle 2 s messen. Wegen Monotonie schließen die Randsummen die Menge bei Abstand 1/6 l ein. Die Gerade liefert mehr als der Bogen, also fehlen Messungen im Inneren."},self:true}
  ]);
}
