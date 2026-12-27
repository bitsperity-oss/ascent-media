import { attempt } from "../../tools/math/worksheet.js";
export default async function({assert,page,frame,bounds,snap}){
  const pos=async(name,n)=>{
    const key=frame.getByRole("slider",{name});
    await key.press("Home");
    for(let i=0;i<n/5;i++)await key.press("PageUp");
    assert.equal(await key.inputValue(),String(n));
  };
  await pos("Auf 80 %",10);
  await pos("Um 80 %",40);
  await attempt(frame,{left:"loss",right:"rest"});
  assert.equal(await frame.locator("[data-check=retry]").count(),2);
  await attempt(frame,{left:"rest",right:"loss"});
  assert.match(await frame.locator(".result").innerText(),/vertauscht/);
  await pos("Auf 80 %",40);
  await pos("Um 80 %",10);
  await attempt(frame,{left:"rest",right:"loss"});
  assert.match(await frame.locator(".result").innerText(),/Mit Hilfe gezeigt/);
  await page.emulateMedia({reducedMotion:"reduce"});
  await frame.locator(".illustration").scrollIntoViewIfNeeded();
  await snap("pegel");
  await bounds();
}
