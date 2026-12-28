import { drag } from "../../tools/math/drag.js";
export default async function(ctx){
  const {frame,size,assert,snap,bounds}=ctx;
  const title=frame.locator(".compare-reading strong");
  const field=name=>frame.getByRole("slider",{name,exact:true});
  const button=name=>frame.getByRole("button",{name,exact:true});
  const use=node=>size==="phone"?node.tap():node.click();
  const scene={canvas:frame.locator(".compare-frame canvas"),w:760,h:400};
  async function see(name){
    await frame.waitForTimeout(730);await bounds();await snap(name);
  }
  assert.match(await title.innerText(),/2 von 5/);
  await drag(ctx,[184,183],[240,183],scene);
  assert.match(await title.innerText(),/2 von 6/);
  await use(button("Portionen"));await see("schalen");
  assert.equal(await frame.getByRole("slider").count(),1);
  await drag(ctx,[324,81],[660,81],scene);
  assert.match(await title.innerText(),/6 von 18/);
  await field("Ganze Portionen").press("ArrowLeft");
  assert.match(await title.innerText(),/5 von 15/);
  await button("Portionen").press("ArrowRight");await see("anteil");
  assert.equal(await frame.getByRole("slider").count(),0);
  assert.match(await title.innerText(),/Gleicher Anteil/);
  await button("Vergleich").press("Home");
  assert.equal(await field("Goldene Samen").inputValue(),"4");
  await field("Rote Samen").press("Home");
  await see("eins");
  await use(button("Vergleich"));assert.match(await title.innerText(),/Mehr Rot bei „Portionen“/);
  await use(button("Frei"));
  await field("Goldene Samen").press("ArrowLeft");
  assert.match(await frame.locator(".compare-reading p").innerText(),/ungeraden/);
  await use(button("Ausgangslage"));
  assert.match(await title.innerText(),/2 von 5/);
  assert.equal(await frame.getByRole("slider").count(),2);
  await bounds();
}
