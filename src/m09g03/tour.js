import { attempt,proceed } from "../../tools/math/worksheet.js";
import { viewDrawing } from "../../tools/math/board.js";
export default async function(ctx){
  const {frame,assert,bounds}=ctx;
  async function draw(lines){
    for(const k of lines.replaceAll(" ",""))await frame.getByRole("button",{name:"Punkt "+k,exact:true}).click();
  }
  async function dashed(){
    await frame.getByRole("button",{name:"Linie durchgezogen"}).click();
  }
  async function fold(values,name){
    await attempt(frame,values);
    await ctx.page.emulateMedia({reducedMotion:"no-preference"});
    await frame.locator(".illustration").scrollIntoViewIfNeeded();
    await ctx.snap(name);
    await frame.getByRole("button",{name:"Faltung ansehen"}).click();
    await ctx.page.waitForTimeout(1700);
    await ctx.snap(name+"-halb");
    await viewDrawing(ctx,name+"-zu");
    await proceed(frame);
  }
  const c=frame.locator(".illustration canvas");
  await c.scrollIntoViewIfNeeded();
  const b=await c.boundingBox();
  for(const u of [380-6*319/9,380+319/9]){
    const position={x:b.width*u/760,y:b.height*(200+1.5*319/9)/400};
    if(ctx.size==="phone")await c.tap({position});else await c.click({position});
  }
  assert.match(await c.getAttribute("aria-label"),/Ergänzt sind AC/);
  await frame.getByRole("button",{name:"Letzte Änderung zurück"}).click();
  await draw("BC CD FG GH CG DH AI BI EJ FJ");
  await attempt(frame,{first:"BC AE",second:"AI CD"});
  assert.match(await frame.locator(".workpad:visible").innerText(),/Länge stimmt/);
  await fold({first:"BC BI",second:"CD AI"},"prisma");
  await draw("BC CF DF EF AC");
  await attempt(frame,{});
  assert.match(await frame.locator(".result:visible").innerText(),/AC/);
  await dashed();await draw("AC");await attempt(frame,{});
  await viewDrawing(ctx,"prisma-sicht");await proceed(frame);
  await draw("AE BE BF CF CG DG DH AH");
  await attempt(frame,{first:"AE AH",second:"HA EA"});
  assert.match(await frame.locator(".workpad:visible").innerText(),/bereits markiert/);
  await fold({first:"AE AH",second:"CF CG"},"pyramide");
  await draw("BC CE");await dashed();await draw("AD CD DE");
  await attempt(frame,{});
  assert.match(await frame.locator(".result:visible").innerText(),/gezeigt/);
  await viewDrawing(ctx,"pyramide-sicht");await bounds();
}
