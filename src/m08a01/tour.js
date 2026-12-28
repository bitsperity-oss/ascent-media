import { dial } from "../../tools/math/scale.js";
import { pauseAmbient } from "../../tools/math/pause.js";
export default async function({assert,frame,page,snap,bounds}){
  const cell=frame.locator(".tiles button").first(),caption=frame.locator(".count");
  assert.match(await caption.innerText(),/45 Lichter/);
  await frame.getByRole("button",{name:"Löschen"}).click();
  assert.match(await caption.innerText(),/ersten/);
  if(await page.evaluate(()=>navigator.maxTouchPoints>0))await cell.tap();
  else await cell.click();
  assert.match(await caption.innerText(),/5 · 1/);
  await cell.press("ArrowRight");
  await page.keyboard.press("Space");
  assert.match(await caption.innerText(),/5 · 2/);
  const at=await frame.locator(".tiles button").nth(10).boundingBox();
  await page.mouse.move(at.x+at.width/2,at.y+at.height/2);
  await page.mouse.down();
  await page.mouse.move(at.x+at.width*4.5,at.y+at.height/2,{steps:10});
  await page.mouse.up();
  assert.match(await caption.innerText(),/5 · 7/);
  await dial(frame,"Abstand",10);await dial(frame,"Höhe je Schritt",2);
  await frame.getByRole("button",{name:/Erste Farbe/}).click();
  await snap("stufen");await bounds();
  await pauseAmbient(frame,"Leuchten");
  const glow=frame.locator(".sky canvas");
  const changes=()=>glow.evaluate(async canvas=>{
    const next=()=>new Promise(resolve=>requestAnimationFrame(resolve));
    await next();await next();
    const before=canvas.toDataURL();
    for(let i=0;i<5;i++)await next();
    return before!==canvas.toDataURL();
  });
  assert.equal(await changes(),false,"In Ruhe bleibt auch das Bild stehen");
  await frame.getByRole("button",{name:"Leuchten",exact:true}).click();
  assert.equal(await changes(),true,"Nach dem Start verändert sich die Helligkeit");
  await frame.getByRole("button",{name:"Pause",exact:true}).click();
  assert.equal(await changes(),false);
  await frame.getByRole("button",{name:"Abstände zurücksetzen"}).click();
  assert.equal(await frame.getByRole("slider",{name:"Höhe je Schritt"}).inputValue(),"1");
}
