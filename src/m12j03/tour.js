import { attempt,proceed } from "../../tools/math/worksheet.js";

export default async function({assert,frame,page,snap,bounds}){
  await attempt(frame,{a:"0,1",b:"0,05",why:"seeds"});
  await proceed(frame);
  const panel=frame.locator(".workpad:visible");
  const add=amount=>frame.getByRole("button",{name:amount+" Schalen",exact:true});
  await attempt(frame,{s:"0,1",diff:0});
  assert.match(await panel.locator(".result").innerText(),/100 Schalen/);
  await add(400).click();
  assert.ok(await add(100).isDisabled());
  const scratch=frame.getByRole("textbox",{name:"Eigene Rechnung"});
  await scratch.fill("sqrt(0,260704-0,50112^2)");await scratch.press("Enter");
  assert.match(await frame.locator(".calc-strip output").innerText(),/0,097891/);
  await page.emulateMedia({reducedMotion:"reduce"});
  await snap("klein");await bounds();
  await attempt(frame,{s:"0,0979",diff:"−0,0021"});await proceed(frame);
  assert.equal(await scratch.inputValue(),"");
  for(let i=0;i<4;i++)await add(100).click();
  assert.match(await frame.locator(".illustration canvas").getAttribute("aria-label"),/0,2570736/);
  await bounds();await snap("gross");
  await attempt(frame,{s:"0,05",diff:0});
  assert.ok(await panel.locator("[data-check=retry]").count()>=1);
  await attempt(frame,{s:"sqrt(0,2570736-0,50444^2)",diff:"0,0011"});
  await proceed(frame);
  await frame.getByRole("button",{name:"Zurück",exact:true}).click();
  assert.match(await panel.locator(".result:visible").innerText(),/gezeigt/);
  assert.ok(await add(100).isDisabled());
  await proceed(frame);
  await attempt(frame,{next:"1/10",expect:"approx",expand:"a"});
  assert.match(await panel.locator(".result").innerText(),/gezeigt/);
  await bounds();await snap("beleg");
}
