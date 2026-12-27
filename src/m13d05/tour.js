import { attempt,proceed,worksheet } from "../../tools/math/worksheet.js";

export default async function(ctx){
  const {frame,size,assert,snap,bounds}=ctx;
  async function apply(type,to,from,k){
    await frame.getByLabel("Umformung",{exact:true}).selectOption(type);
    await frame.getByLabel("Zielzeile",{exact:true}).selectOption(String(to));
    if(type==="add")await frame.getByLabel("Quellzeile",{exact:true}).selectOption(String(from));
    await frame.getByLabel("Faktor",{exact:true}).fill(k);
    await frame.getByRole("button",{name:"Anwenden"}).click();
  }
  await apply("add",1,0,"-1/4");
  await attempt(frame,{});
  assert.match(await frame.locator(".result:visible").innerText(),/Anteil von B/);
  if(size==="phone"){
    await apply("scale",0,1,"5/4");await apply("add",0,1,"-1/7");await apply("scale",1,0,"8/7");
  }else{
    await apply("scale",1,0,"8/7");await apply("add",0,1,"-0,1");await apply("scale",0,1,"5/4");
  }
  await frame.getByRole("button",{name:"Letzten Schritt zurück"}).click();
  await attempt(frame,{});
  assert.match(await frame.locator(".result:visible").innerText(),/Diagonaleintrag/);
  await frame.getByRole("button",{name:"Schritt wiederholen"}).click();
  const canvas=frame.locator(".illustration canvas");
  assert.match(await canvas.getAttribute("aria-label"),/A₁, B₁.*rechts 9\/7, -1\/7.*rechts -2\/7, 8\/7/);
  await frame.locator(".row-lab summary").click();
  assert.equal(await frame.locator(".row-lab li").count(),4);
  await attempt(frame,{});await bounds();
  await canvas.scrollIntoViewIfNeeded();await snap("umkehr");await proceed(frame);
  const cells=frame.locator(".ledger input");
  for(const [i,x] of ["1","0","0","1"].entries())await cells.nth(i).fill(x);
  await attempt(frame,{first:0,second:0});
  assert.ok(await frame.locator("[data-check=retry]").count());
  await attempt(frame,{first:"-4/35",second:"0,1*8/7"});
  await canvas.scrollIntoViewIfNeeded();await snap("probe");await proceed(frame);
  await worksheet(ctx,[{mistake:{a:198,b:102,claim:"yes"},answer:{a:"(9*198-102)/7",b:60,claim:"negative"}}]);
}
