import { attempt } from "../../tools/math/worksheet.js";
export default async function({assert,frame,page,snap,bounds}){
  const submit=()=>attempt(frame,{real:1500,plan:6});
  const result=frame.locator(".result");
  await attempt(frame,{real:15,plan:0.06});
  assert.equal(await frame.locator("[data-check=retry]").count(),2);
  await submit();
  assert.match(await result.innerText(),/Pflock/);
  const a=frame.getByRole("slider",{name:"Punkt A"});
  for(let i=0;i<2;i++)await a.press("ArrowRight");
  await submit();
  assert.match(await result.innerText(),/3,5 cm/);
  const img=frame.locator(".illustration canvas");
  await img.scrollIntoViewIfNeeded();
  const b=await img.boundingBox();
  const w=Math.min(b.width,b.height*760/400);
  const pt=n=>b.x+b.width/2+(n-10)*w*32/760;
  await page.mouse.move(pt(10),b.y+b.height/2);
  await page.mouse.down();
  await page.mouse.move(pt(15),b.y+b.height/2,{steps:10});
  await page.mouse.up();
  await submit();
  assert.match(await result.innerText(),/Mit Hilfe gezeigt/);
  await img.scrollIntoViewIfNeeded();
  await snap("steg");
  await bounds();
}
