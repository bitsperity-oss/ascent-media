import { attempt,proceed } from "../../tools/math/worksheet.js";
export default async function({frame,assert,snap,bounds}){
  const art=frame.locator(".scale-art"),range=frame.getByRole("slider");
  const rect=await art.boundingBox();
  await art.click({position:{x:rect.width*.5,y:rect.height*.5}});
  assert.equal(await range.inputValue(),"4");
  await attempt(frame,{decimal:"1,25"});
  assert.match(await frame.locator(".result:visible").innerText(),/4 von 5/);
  await snap("viertel");
  await range.press("ArrowRight");
  await attempt(frame,{decimal:"5/4"});
  assert.equal(await frame.locator("[data-check=retry]").count(),1);
  await attempt(frame,{decimal:"1,250"});
  await proceed(frame);
  await range.press("End");
  await frame.getByRole("button",{name:"Einen Schritt zurück"}).click();
  await attempt(frame,{gap:"7/4"});
  await attempt(frame,{gap:"2/8"});
  assert.match(await frame.locator(".result:visible").innerText(),/Mit Hilfe gezeigt/);
  await bounds();
  await snap("abstand");
}
