import { drag } from "../../tools/math/drag.js";
export default async function(ctx){
  const {frame,size,assert,snap,bounds}=ctx;
  const title=frame.locator(".compare-reading strong");
  const field=name=>frame.getByRole("slider",{name,exact:true});
  const button=name=>frame.getByRole("button",{name,exact:true});
  const use=node=>size==="phone"?node.tap():node.click();
  const scene={canvas:frame.locator(".compare-frame canvas"),w:760,h:400};
  const seen=async(name)=>{
    const still=await frame.evaluate(()=>matchMedia("(prefers-reduced-motion: reduce)").matches);
    await frame.waitForTimeout(still?50:870);
    await bounds();await snap(name);
  };
  assert.match(await title.innerText(),/9 im Zaun · 6/);
  await use(button("Schatten zuerst"));
  assert.match(await title.innerText(),/8 im Schatten · 6/);
  await seen("umgekehrt");
  await button("Schatten zuerst").press("ArrowRight");
  await seen("ringe");
  assert.match(await title.innerText(),/6 von 12/);
  await drag(ctx,[474,373],[376,373],scene);
  assert.equal(await field("Zaunbreite").inputValue(),"2");
  await drag(ctx,[602,247],[602,340],scene);
  assert.equal(await field("Schattentiefe").inputValue(),"3");
  assert.match(await title.innerText(),/6 von 12/);
  await snap("halb");
  await field("Zaunbreite").press("End");
  assert.match(await title.innerText(),/12 von 12/);
  await snap("ganz");
  await drag(ctx,[602,340],[602,150],scene);
  assert.match(await title.innerText(),/4 von 12/);
  await use(button("Ausgangslage"));
  assert.equal(await field("Zaunbreite").inputValue(),"3");
  assert.equal(await field("Schattentiefe").inputValue(),"2");
  assert.equal(await button("Zaun zuerst").getAttribute("aria-pressed"),"true");
  await bounds();
}
