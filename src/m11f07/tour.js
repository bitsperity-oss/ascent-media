import { worksheet,attempt,proceed } from "../../tools/math/worksheet.js";
import { dial } from "../../tools/math/scale.js";
export default async function(ctx){
  const {frame,assert,bounds,snap}=ctx;
  await worksheet(ctx,[{mistake:{u:"3|4|12",d:169,share:"3/2"},answer:{u:"3|4|12",d:13,share:"0,5"}}]);
  await proceed(frame);
  await dial(frame,"Faktor t ab A",2);
  await attempt(frame,{c:"1,5|2|6",from:"full"});
  assert.match(await frame.locator(".result:visible").innerText(),/halbem Weg/);
  await dial(frame,"Faktor t ab A",6);
  await attempt(frame,{c:"(13/2 | 7 | 23)",from:"add"});
  await bounds();await snap("verlaengert");await proceed(frame);
  await worksheet(ctx,[{mistake:{reverse:".5",corner:"away"},answer:{reverse:"-0,5",corner:"sign"}}]);
}
