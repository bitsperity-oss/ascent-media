import { attempt,proceed,worksheet } from "../../tools/math/worksheet.js";

export default async function(ctx){
  const {frame,assert,snap,bounds,page}=ctx;
  await worksheet(ctx,[{mistake:{first:13,next:61,errors:"inclusive"},answer:{first:12,next:60,errors:"right"}}]);
  await proceed(frame);
  const sel=frame.getByRole("combobox",{name:"Binomialmodell"});
  const k=frame.getByRole("textbox",{name:"Trefferzahl k"});
  const output=frame.locator(".bin-table output");
  async function lookup(i,n,re){
    await sel.selectOption(String(i));await k.fill(String(n));await k.press("Enter");
    assert.match(await output.innerText(),re);
  }
  await lookup(0,21,/0 bis 20/);
  await lookup(0,12,/25,172234/);
  await sel.selectOption("1");assert.equal(await output.innerText(),"");
  await lookup(1,11,/11,333146/);
  assert.equal(await frame.locator(".workpad:visible [data-check=ok]").count(),0);
  await attempt(frame,{alpha:"11,33",beta:"25,17",level:"add"});
  assert.ok(await frame.locator(".workpad:visible [data-check=retry]").count()>=3);
  await attempt(frame,{alpha:"25,17",beta:"11,33",level:"no"});
  await page.emulateMedia({reducedMotion:"reduce"});
  await frame.getByRole("button",{name:"Noch einmal ansehen"}).waitFor({state:"hidden"});
  await frame.locator(".bin-table").scrollIntoViewIfNeeded();
  await bounds();await snap("klein");await proceed(frame);
  assert.equal(await k.inputValue(),"");
  await lookup(0,100,/< 0,000001/);await lookup(0,60,/2,844397/);
  await lookup(1,59,/1,249841/);
  await attempt(frame,{alpha:"2,84",beta:"1,25",power:"97,16"});
  assert.ok(await frame.locator(".workpad:visible [data-check=retry]").count());
  await attempt(frame,{power:"98,75"});
  assert.match(await frame.locator(".illustration canvas").getAttribute("aria-label"),/ab 60 .* höchstens 59/);
  await frame.locator(".illustration").scrollIntoViewIfNeeded();
  await bounds();await snap("gross");await proceed(frame);
  await lookup(1,12,/14,765048/);
  await worksheet(ctx,[
    {mistake:{r:12,beta:11,claim:"less"},answer:{r:13,beta:"14,77",claim:"jump"}},
    {answer:{advice:"100 Samen erfüllen 2,84 < 5 und 1,25 < 2 in Prozent. 20 verfehlt beides. Mit √(p(1-p)/n) wird 0,1 in Standardfehlern um √5 größer. Um eine Kopplung durch Pilze zu vermeiden, getrennte Plätze mit denselben Bedingungen einrichten und auf Unabhängigkeit prüfen."},self:true}
  ]);
}
