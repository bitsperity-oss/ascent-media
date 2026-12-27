import { attempt,proceed } from "../../tools/math/worksheet.js";
export default async function({assert,frame,snap,bounds}){
  await attempt(frame,{fifth:90,full:450});
  assert.equal(await frame.locator("[data-check=retry]").count(),2);
  await attempt(frame,{fifth:"450/3",full:750});
  await proceed(frame);
  await attempt(frame,{mark:500});
  assert.match(await frame.locator(".result:visible").innerText(),/9\/15/);
  const pane=frame.locator(".scale-height"),rect=await pane.boundingBox();
  await pane.click({position:{x:rect.width*307/760,y:rect.height*150/400}});
  assert.equal(await frame.getByRole("slider").inputValue(),"10");
  await attempt(frame,{mark:300});
  assert.equal(await frame.locator(".workpad:visible [data-check=retry]").count(),1);
  await attempt(frame,{mark:500});
  await snap("strich");
  await proceed(frame);
  await attempt(frame,{shape:"same"});
  await attempt(frame,{shape:"less"});
  await frame.locator(".illustration").scrollIntoViewIfNeeded();
  await bounds();
  await snap("spitze");
}
