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
  assert.match(await title.innerText(),/0,3.*0,4/);
  await use(button("Aufklappen"));
  await seen("lupe");
  assert.match(await title.innerText(),/0,36 cm/);
  await drag(ctx,[442,262],[318,262],scene);
  assert.equal(await field("Feine Schritte").inputValue(),"4");
  assert.match(await title.innerText(),/0,34 cm/);
  await drag(ctx,[286,79],[99,79],scene);
  assert.equal(await field("Abschnitt").inputValue(),"0");
  assert.match(await title.innerText(),/0,04 cm/);
  await seen("vier");
  await button("Aufklappen").press("ArrowRight");
  await seen("einordnen");
  assert.match(await title.innerText(),/0,04 cm/);
  await field("Abschnitt").press("End");
  await field("Feine Schritte").press("End");
  assert.match(await title.innerText(),/1,00 cm/);
  await seen("eins");
  await use(button("Aufklappen"));
  await seen("rechts");
  await use(button("Ausgangslage"));
  assert.equal(await field("Abschnitt").inputValue(),"3");
  assert.equal(await field("Feine Schritte").inputValue(),"6");
  assert.equal(await button("Lineal").getAttribute("aria-pressed"),"true");
  await bounds();
}
