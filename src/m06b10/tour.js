import { worksheet,attempt,proceed } from "../../tools/math/worksheet.js";
import { dial } from "../../tools/math/scale.js";

export default async function(ctx){
  const {frame,size,assert,snap,bounds}=ctx;
  await worksheet(ctx,[{mistake:{share:"b",know:"a"},answer:{share:"a",know:"missing"}}]);
  await proceed(frame);
  const issue=async pattern=>assert.match(await frame.locator(".result:visible").innerText(),pattern);
  await attempt(frame,{left:12,right:12});
  await issue(/Gleichstand/);
  await dial(frame,"Ganzes Beet A",8);
  await attempt(frame,{left:16,right:12});
  await issue(/insgesamt kleiner/);
  const tall=size==="phone";
  await dial(frame,"Ganzes Beet B",tall?7:5);
  if(tall)await dial(frame,"Ganzes Beet A",11);
  await attempt(frame,tall?{left:22,right:21}:{left:16,right:15});
  await snap("klein");await bounds();
  await proceed(frame);
  await attempt(frame,{left:16,right:15});
  await issue(/andere Beet/);
  await dial(frame,"Ganzes Beet A",4);
  await dial(frame,"Ganzes Beet B",4);
  await attempt(frame,{left:8,right:12});
  await snap("gross");await bounds();
  await proceed(frame);
  await worksheet(ctx,[{answer:{first:6,last:6,reason:"Beim Paar 9 und 10 gibt es 6 und 6. Bei 24 und 25 ist es 16 und 15, bei 12 und 20 dagegen 8 und 12. Wir müssen wissen, wie groß die ganzen Beete im Vergleich sind."},self:true}]);
}
