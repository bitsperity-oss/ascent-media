import { worksheet,proceed,attempt } from "../../tools/math/worksheet.js";
export default async function(ctx){
  const {frame,size,page,bounds,assert,snap}=ctx;
  await worksheet(ctx,[{mistake:{d:"3x²",zero:"0",necessary:"value"},answer:{d:"3(x-1)(x+1)",zero:"1;-1",necessary:"left"}}]);
  await proceed(frame);
  const buttons=frame.locator(".spot-map button");
  for(const b of await buttons.all())await b.click();
  await attempt(frame,{top:"one"});
  assert.match(await frame.locator(".result:visible").innerText(),/Teste x/);
  await buttons.nth(1).click();
  await attempt(frame,{top:"minus"});await bounds();await snap("zeichen");
  await proceed(frame);
  if(size==="phone"){
    const canvas=frame.locator(".coord-plane");
    await canvas.scrollIntoViewIfNeeded();
    const r=await canvas.boundingBox();
    for(const [x,y] of [[-1,2],[1,-2]])await page.touchscreen.tap(r.x+r.width*(68+(x+2)*623/4)/760,r.y+r.height*(53+(3-y)*291/6)/400);
    await attempt(frame,{});
  }else await attempt(frame,{high:"(-1|2)",low:"1|-2"});
  await bounds();await snap("innen");await proceed(frame);
  await worksheet(ctx,[{mistake:{left:"-3|-18",right:"3|18",winners:"a"},answer:{left:"-3|-27+9",right:"3|18",winners:"b"}}]);
}
