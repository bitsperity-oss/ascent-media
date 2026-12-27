import { worksheet,attempt,proceed } from "../../tools/math/worksheet.js";
import { dial } from "../../tools/math/scale.js";
export default async function(ctx){
  const {frame,bounds,assert,snap}=ctx;
  await worksheet(ctx,[{mistake:{b:1,rest:"5|4|0"},answer:{b:1,rest:"4|2|0"}}]);
  await proceed(frame);
  await dial(frame,"Anzahl a",2);await attempt(frame,{verify:"x"});
  assert.match(await frame.locator(".result:visible").innerText(),/Höhe/);
  await dial(frame,"Anzahl b",1);await attempt(frame,{verify:"y"});
  await bounds();await snap("weg");await proceed(frame);
  await worksheet(ctx,[{mistake:{a:2,b:2,possible:"b"},answer:{a:2,b:1,possible:"no"}}]);
}
