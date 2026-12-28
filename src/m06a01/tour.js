import { drag } from "../../tools/math/drag.js";
export default async function({page,frame,size,snap,assert,bounds}){
  const area=frame.locator(".compare-reading");
  const button=name=>frame.getByRole("button",{name,exact:true});
  const use=node=>size==="phone"?node.tap():node.click();
  const see=async(label,check)=>{
    assert.match(await area.innerText(),check);
    await frame.waitForTimeout(await frame.evaluate(()=>matchMedia("(prefers-reduced-motion: reduce)").matches)?40:900);
    await bounds();await snap(label);
  };
  assert.match(await area.innerText(),/Wie viele/);
  await use(button("Fünfer"));
  await see("fuenf",/7 · 5 \+ 2 = 37/);
  await button("Fünfer").press("ArrowRight");
  await see("zehn",/3 · 10 \+ 7 = 37/);
  assert.equal(await button("Zehner").getAttribute("aria-pressed"),"true");
  await use(button("Neue Ernte"));
  await use(button("Zehner"));
  await use(button("Fünfer"));
  assert.match(await area.innerText(),/4 · 5 \+ 4 = 24/);
  await use(button("Neue Ernte"));
  await use(button("Fünfer"));
  await use(button("Zehner"));
  await see("genau",/3 · 10 = 30/);
  await use(button("Ausgangslage"));
  assert.match(await area.innerText(),/Wie viele/);
  assert.equal(await button("Einzeln").getAttribute("aria-pressed"),"true");
  const board={canvas:frame.locator(".compare-frame canvas"),w:900,h:500};
  await drag({page,frame,size},[207,248],[646,248],board);
  await frame.locator('.compare-modes button[aria-pressed=true]').filter({hasText:"Fünfer"}).waitFor();
  assert.match(await area.innerText(),/7 · 5 \+ 2 = 37/);
  await drag({page,frame,size},[646,249],[207,249],board);
  await frame.locator('.compare-modes button[aria-pressed=true]').filter({hasText:"Einzeln"}).waitFor();
}
