import { worksheet,attempt,proceed } from "../../tools/math/worksheet.js";
export default async function(ctx){
  const {frame,size,page,bounds,assert,snap}=ctx;
  async function pick(i){
    const c=frame.locator(".spot-map canvas");await c.scrollIntoViewIfNeeded();
    const r=await c.boundingBox(),x=r.x+(115+106*(i-1))*r.width/760,y=r.y+276*r.height/400;
    if(size==="phone")await page.touchscreen.tap(x,y);else await page.mouse.click(x,y);
    assert.equal(await frame.getByRole("button",{name:"Topf "+i,exact:true}).getAttribute("aria-pressed"),"true");
  }
  for(const i of [1,3,6])await pick(i);
  await attempt(frame,{q:".3",path:"0,324135"});
  assert.match(await frame.locator(".result:visible").innerText(),/3 Töpfe/);
  await pick(5);await attempt(frame,{q:".3",path:"0,7^4*0,3^2"});
  await bounds();await snap("fenster");await proceed(frame);
  await worksheet(ctx,[{mistake:{order:36,ways:30,same:"half"},answer:{order:30,ways:15,same:"complement"}},
    {mistake:{exact:".021609",percent:"2,1609",minimum:"same"},answer:{exact:"0,324135",percent:"32,4135",minimum:"up"}},
    {mistake:{on:".021609",off:".021609",rule:"yes"},answer:{on:".012348",off:".043218",rule:"no"}}]);
}
