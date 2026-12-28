import { drag } from "../../tools/math/drag.js";
export default async function(ctx){
  const {frame,size,assert,snap,bounds}=ctx;
  const title=frame.locator(".compare-reading strong");
  const field=name=>frame.getByRole("slider",{name,exact:true});
  const button=name=>frame.getByRole("button",{name,exact:true});
  const use=node=>size==="phone"?node.tap():node.click();
  const scene={canvas:frame.locator(".compare-frame canvas"),w:900,h:500};
  const seen=async(name)=>{
    await frame.waitForTimeout(await frame.evaluate(()=>matchMedia("(prefers-reduced-motion: reduce)").matches)?50:980);
    await bounds();await snap(name);
  };
  await use(button("Hälften"));
  assert.match(await title.innerText(),/B gibt/);
  await seen("haelften");
  await drag(ctx,[429,126],[333,126],scene);
  assert.equal(await field("Brot A").inputValue(),"3");
  assert.match(await frame.locator(".compare-reading p").innerText(),/überragt/);
  await seen("klein");
  await button("Hälften").press("ArrowRight");
  await seen("viertel");
  await field("Brot B").press("Home");
  assert.match(await title.innerText(),/Gleich lange/);
  await use(button("Brot A erhöhen"));
  assert.match(await title.innerText(),/A gibt/);
  await drag(ctx,[361,338],[793,338],scene);
  assert.equal(await field("Brot B").inputValue(),"12");
  await use(button("Ausgangslage"));
  await frame.locator('.compare-modes button[aria-pressed="true"]').filter({hasText:"Ganz"}).waitFor();
  assert.equal(await field("Brot A").inputValue(),"5");
  assert.equal(await field("Brot B").inputValue(),"10");
  assert.equal(await button("Ganz").getAttribute("aria-pressed"),"true");
  await bounds();
}
