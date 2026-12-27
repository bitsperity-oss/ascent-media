import { attempt,proceed } from "../../tools/math/worksheet.js";
import { argument } from "../../tools/math/argument.js";

export default async function(ctx){
  const {frame,size,page,bounds,assert,snap}=ctx;
  const canvas=frame.locator(".spot-map canvas");
  async function pick(d){
    await canvas.scrollIntoViewIfNeeded();
    const r=await canvas.boundingBox(),theta=d*Math.PI/180;
    const x=r.x+r.width*(300+188*Math.cos(theta))/600,y=r.y+r.height*(268-188*Math.sin(theta))/536;
    const target=frame.getByRole("button",{name:"Winkel "+d+" Grad",exact:true});
    const before=await target.getAttribute("aria-pressed");
    const b=await target.boundingBox();
    assert.ok(Math.hypot(b.x+b.width/2-x,b.y+b.height/2-y)<1);
    if(size==="phone")await page.touchscreen.tap(x,y);
    else await page.mouse.click(x,y);
    assert.notEqual(await target.getAttribute("aria-pressed"),before);
  }
  for(let d=0;d<360;d+=30)await pick(d);
  await frame.getByRole("button",{name:"Auswahl leeren"}).click();
  await pick(30);await attempt(frame,{});
  assert.match(await frame.locator(".result:visible").innerText(),/120°/);
  await pick(30);await pick(0);
  await attempt(frame,{});
  assert.match(await frame.locator(".result:visible").innerText(),/Umläufe/);
  for(const d of [90,180,270])await pick(d);
  await attempt(frame,{});
  await canvas.scrollIntoViewIfNeeded();await bounds();await snap("quadrat");await proceed(frame);
  const fields=frame.locator(".ledger input");
  for(const [j,x] of [1,1,1,1,1,1,-1,1].entries())await fields.nth(j).fill(String(x));
  await attempt(frame,{});
  assert.equal(await fields.nth(2).getAttribute("aria-invalid"),"true");
  await fields.nth(2).fill("-1");await attempt(frame,{});
  await bounds();await snap("probe");await proceed(frame);
  await argument(ctx,{bad:"visible",reason:/nur zwölf/,order:["length","angle","range","split","finish"],
    free:"Aus r⁴=1 und r≥0 folgt r=1. Für 0°≤α<360° ist 4α ein Vielfaches von 360° unter 1440°. Also 0°,90°,180°,270° als Startwinkel und jeder ist durch zweimaliges Quadrieren geprüft."});
  await proceed(frame);
  await pick(0);await attempt(frame,{gap:90});
  assert.match(await frame.locator(".result:visible").innerText(),/180°/);
  await pick(0);
  for(const d of [60,180,300])await pick(d);
  await attempt(frame,{gap:120});
  assert.match(await frame.locator(".result:visible").innerText(),/gezeigt/);
  await canvas.scrollIntoViewIfNeeded();await bounds();await snap("dreieck");
}
