import { drag } from "../../tools/math/drag.js";

export default async function(ctx){
  const {frame,size,assert,snap,bounds}=ctx;
  const title=frame.locator(".compare-reading strong"),text=frame.locator(".compare-reading p");
  const field=name=>frame.getByRole("slider",{name,exact:true});
  const button=name=>frame.getByRole("button",{name,exact:true});
  const use=node=>size==="phone"?node.tap():node.click();
  const scene={canvas:frame.locator(".compare-frame canvas"),w:760,h:400};
  async function see(name){
    await frame.waitForTimeout(620);await bounds();await snap(name);
  }
  assert.match(await title.innerText(),/A1 · 3/);
  await drag(ctx,[125,108],[549,108],scene);
  assert.match(await title.innerText(),/A5 · 9/);
  await see("dicht");
  await field("Spalte").press("ArrowLeft");
  assert.match(await title.innerText(),/A4 · 0/);
  await drag(ctx,[443,108],[443,214],scene);
  assert.match(await title.innerText(),/B4 · 3/);
  await field("Spalte").press("ArrowLeft");
  assert.match(await title.innerText(),/B3 · 1/);
  assert.match(await text.innerText(),/nur rechts/);
  await use(button("Jedes dritte"));await see("verteilt");
  assert.equal(await frame.getByRole("slider").count(),1);
  assert.match(await title.innerText(),/12 auf 6 m² · 2/);
  await field("Startfeld").press("ArrowRight");
  assert.match(await title.innerText(),/24 auf 6 m² · 4/);
  await drag(ctx,[231,108],[337,108],scene);
  assert.match(await title.innerText(),/18 auf 6 m² · 3/);
  await button("Jedes dritte").press("End");await see("wiese");
  assert.match(await title.innerText(),/54 auf 18 m² · 3/);
  assert.match(await text.innerText(),/B3.*2 darunter/);
  assert.equal(await frame.getByRole("slider").count(),0);
  await use(button("Ein Feld"));assert.match(await title.innerText(),/B3 · 1/);
  await use(button("Ausgangslage"));assert.match(await title.innerText(),/A1 · 3/);
  await bounds();
}
