import { attempt,proceed } from "../../tools/math/worksheet.js";

export default async function(ctx){
  const {frame,size,assert,snap,bounds}=ctx;
  const cell=n=>frame.getByRole("textbox",{name:"Formel in "+n});
  const entry=frame.locator(".copy-note"),report=frame.locator(".copy-value");
  const use=node=>size==="phone"?node.tap():node.click();
  async function check(values,pattern=/gezeigt/){
    await attempt(frame,values);
    assert.match(await frame.locator(".workpad:visible .result").innerText(),pattern);
  }
  async function next(name){
    await bounds();await snap(name);await proceed(frame);
  }
  await cell("B5").fill("=B2+B3+B3");await cell("B5").press("Enter");
  assert.match(await entry.innerText(),/drei Anzahlen/);
  await cell("B5").fill(size==="phone"?"=B3+B4+B2":"=SUMME(B2:B4)");
  await use(frame.getByRole("button",{name:"Summe bilden"}));
  assert.match(await report.innerText(),/20/);
  await check({sum:20});await next("summe");
  await attempt(frame,{green:60,cell:"b"});
  await check({green:60,cell:"c"});await next("kopie");
  await cell("C2").fill("=B2/B5");
  await use(frame.getByRole("button",{name:"Nach unten ausfüllen"}));
  assert.match(await entry.innerText(),/B6/);
  assert.match(await report.innerText(),/B3\/B6/);
  await check({red:15},/B6/);await snap("fehler");
  await cell("C2").fill(size==="phone"?"=$B2/$B$5":"=B2/B$5");
  assert.equal(await report.innerText(),"");
  await check({red:15},/ausfüllen/);
  await cell("C2").press("Enter");
  assert.match(await report.innerText(),/B\$5/);
  await check({red:15});await next("fest");
  await check({sum:20,green:55,red:20});await next("wechsel");
  const add=frame.getByRole("slider",{name:"Anzahl in B4"});
  const answer={green:48,red:32,why:"y"};
  await check(answer,/fünf/);
  for(let i=0;i<5;i++)await add.press("ArrowRight");
  await check(answer);await bounds();await snap("beleg");
}
