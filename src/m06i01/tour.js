import { drag } from "../../tools/math/drag.js";
export default async function(ctx){
  const {frame,size,assert,snap,bounds}=ctx;
  const title=frame.locator(".compare-reading strong");
  const side=frame.getByRole("slider",{name:"Obere Seite"});
  const use=async name=>{
    const button=frame.getByRole("button",{name,exact:true});
    if(size==="phone")await button.tap();else await button.click();
    await frame.waitForTimeout(475);await bounds();
  };
  const scene={canvas:frame.locator(".compare-frame canvas"),w:760,h:400};
  await drag(ctx,[353,60],[173,60],scene);
  assert.match(await title.innerText(),/1 m breit und 5 m/);
  await use("Rand");await snap("schmal");
  await drag(ctx,[173,60],[413,60],scene);
  assert.match(await title.innerText(),/immer 12 m/);
  await use("Innen");
  assert.match(await title.innerText(),/5 Quadrate/);
  for(const n of [8,9,8,5]){
    await side.press("ArrowLeft");
    assert.ok((await title.innerText()).startsWith(n+" Quadrate"));
    if(n===9)await snap("quadrat");
  }
  await use("Vergleich");
  await drag(ctx,[89,161],[379,161],scene);
  assert.match(await title.innerText(),/9 m²/);
  await snap("alle");
  await use("Beet");assert.equal(await side.inputValue(),"3");
  await use("Ausgangslage");assert.equal(await side.inputValue(),"4");
  await bounds();
}
