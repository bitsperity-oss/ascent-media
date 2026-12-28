import { drag } from "../../tools/math/drag.js";
export default async function(ctx){
  const {frame,size,assert,snap,bounds}=ctx;
  const title=frame.locator(".compare-reading strong");
  const kind=frame.getByRole("slider",{name:"Körper",exact:true});
  const turn=frame.getByRole("slider",{name:"Drehung",exact:true});
  const use=async name=>{
    const button=frame.getByRole("button",{name,exact:true});
    if(size==="phone")await button.tap();else await button.click();
    await frame.waitForTimeout(470);await bounds();
  };
  const scene={canvas:frame.locator(".compare-frame canvas"),w:760,h:400};
  await drag(ctx,[432,211],[288,211],scene);
  assert.match(await title.innerText(),/Dreiecksprisma · 90°/);
  await snap("gedreht");
  await use("Bauteil");await snap("giebel");
  await use("Umriss");await snap("rechteck");
  await turn.press("Home");await snap("dreieck");
  for(let n=0;n<3;n++)await kind.press("ArrowRight");
  assert.match(await title.innerText(),/Kegel/);
  await snap("kegel");
  await use("Von oben");await snap("kreis");
  await kind.press("Home");
  await use("Bauteil");await snap("wuerfel");
  await use("Dorf");
  for(let i=0;i<7;i++){
    if(i)await kind.press("ArrowRight");
    assert.equal(await kind.inputValue(),String(i));
    if(i===3||i===6)await snap("dorf"+i);
  }
  await turn.press("End");
  assert.match(await title.innerText(),/Kugel · 360°/);
  await use("Ausgangslage");assert.equal(await kind.inputValue(),"2");
  assert.equal(await turn.inputValue(),"0");await bounds();
}
