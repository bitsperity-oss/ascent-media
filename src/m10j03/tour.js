import { attempt,proceed,worksheet } from "../../tools/math/worksheet.js";
export default async function(ctx){
  const {frame,size,snap,assert,bounds}=ctx;
  await attempt(frame,{n:"-1",value:11,a:1,b:11});
  assert.ok(await frame.locator("[data-check=retry]").count()>=2);
  await attempt(frame,{n:10,value:121,a:3,b:41});
  assert.match(await frame.locator(".result:visible").innerText(),/Produkt/);
  await attempt(frame,size==="desktop"?{n:"5+5",value:"10^2+10+11",a:11,b:11}:{n:11,value:143,a:13,b:11});
  await snap("gegenwert");await bounds();await proceed(frame);
  await worksheet(ctx,[{mistake:{scope:"late"},answer:{scope:"some"}}]);
}
