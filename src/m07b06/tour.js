import { attempt } from "../../tools/math/worksheet.js";
export default async function({assert,frame,snap,bounds}){
  const btn=name=>frame.getByRole("button",{name,exact:true});
  const result=frame.locator(".result:visible");
  await attempt(frame,{litres:"1/2"});
  assert.match(await result.innerText(),/vier/);
  for(let i=0;i<2;i++)await btn("Feiner teilen").click();
  for(const i of [1,3,4])await btn("Teil "+i).click();
  await attempt(frame,{litres:"3/4"});
  assert.equal(await frame.locator("[data-check=retry]").count(),1);
  await attempt(frame,{litres:"3/6"});
  await frame.locator(".illustration").scrollIntoViewIfNeeded();
  await snap("viertel");
  for(let i=0;i<4;i++)await btn("Feiner teilen").click();
  assert.equal(await frame.locator(".pieces [aria-pressed=true]").count(),0);
  for(const i of [1,2,4,5,7,8])await btn("Teil "+i).click();
  await attempt(frame,{litres:"0,5"});
  assert.match(await result.innerText(),/Mit Hilfe gezeigt/);
  await bounds();
  await snap("achtel");
}
