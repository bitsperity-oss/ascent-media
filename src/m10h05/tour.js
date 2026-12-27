import { attempt } from "../../tools/math/worksheet.js";
export default async function({assert,frame,snap,bounds,size}){
  const button=(i,put=true)=>frame.getByRole("button",{name:put?"Auf Schale "+i+" legen":"Von Schale "+i+" nehmen"});
  const answer={mean:"(3+12)/10",variance:"0,45",sd:size==="phone"?"0,671":"sqrt(0.45)"};
  await attempt(frame,answer);
  assert.match(await frame.locator(".result").innerText(),/ganze Gewicht/);
  for(const [i,n] of [2,3,5].entries())for(let j=0;j<n;j++)await button(i).click();
  await attempt(frame,{});
  assert.match(await frame.locator(".result").innerText(),/Schale 0/);
  await button(0,false).click();await button(2).click();
  await attempt(frame,{variance:"0,25"});
  assert.ok(await frame.locator("[data-check=retry]").count());
  await attempt(frame,answer);
  assert.match(await frame.locator(".result").innerText(),/gezeigt/);
  assert.match(await frame.locator(".harvest-art").getAttribute("aria-label"),/Mitte bei 1,5/);
  await snap("mitte");await bounds();
  await button(2,false).click();
  assert.ok(await frame.locator(".result").isHidden());
  await button(2).click();await attempt(frame,answer);
}
