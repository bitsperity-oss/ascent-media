import { attempt,proceed } from "../../tools/math/worksheet.js";
import { dial } from "../../tools/math/scale.js";
export default async function({assert,page,frame,bounds,snap,size}){
  await attempt(frame,{v:"600",area:"50"});
  assert.equal(await frame.locator("[data-check=retry]").count(),2);
  await attempt(frame,{v:"6000",area:"30*20"});
  assert.match(await frame.locator(".result").innerText(),/3600/);
  if(size==="phone"){
    const c=frame.locator(".illustration canvas"),b=await c.boundingBox();
    await c.click({position:{x:b.width*.4,y:b.height*188/400}});
  }else await dial(frame,"Höhe der Marke",10);
  await attempt(frame,{v:"6*10^3",area:600});
  await page.emulateMedia({reducedMotion:"reduce"});
  await frame.locator(".illustration").scrollIntoViewIfNeeded();
  await snap("pegel");await bounds();await proceed(frame);
  await attempt(frame,{proof:"600*10",full:"7200/1000",gap:"1,2"});
  assert.match(await frame.locator(".result:visible").innerText(),/gezeigt/);
  await snap("plus");await bounds();
}
