import { drag } from "../../tools/math/drag.js";
import { pauseAmbient } from "../../tools/math/pause.js";
export default async function(ctx){
  const {assert,frame,snap,bounds,page}=ctx,canvas=frame.locator("canvas");
  const press=name=>frame.getByRole("button",{name}).click();
  const read=()=>frame.locator(".readings").innerText();
  await pauseAmbient(frame);
  assert.match(await read(),/Exponent 0,5.*25,13 ml/);
  await canvas.press("Home");assert.match(await read(),/Schnitt bei 0 cm.*Fläche ≈ 0 cm²/);
  await canvas.evaluate(e=>{
    const positions=[];
    e.addEventListener("pointerdown",()=>positions.push(e.getBoundingClientRect().y));
    e.addEventListener("pointermove",a=>{if(a.buttons)positions.push(e.getBoundingClientRect().y);});
    e.addEventListener("pointerup",()=>e.dataset.drift=Math.max(...positions)-Math.min(...positions));
  });
  await drag(ctx,[39,321],[39,78],{canvas});assert.match(await read(),/Schnitt bei 4 cm/);
  assert.ok(+await canvas.getAttribute("data-drift")<1,"Der Schnitt darf beim Ziehen nicht wegrutschen");
  await drag(ctx,[302,199],[275,199],{canvas});
  assert.match(await read(),/Exponent 1 ·.*16,76 ml/);
  await drag(ctx,[340,78],[308,78],{canvas});assert.match(await read(),/Öffnungsradius 1,5 cm/);
  await press("Drehen");await snap("kegel");await bounds();
  await press(/Ansicht/);await canvas.press("ArrowDown");await press("Bewegen");
  await snap("rand");await press("Pause");await bounds();
  await press(/Profil/);await canvas.press("ArrowRight");await canvas.press("+");
  assert.match(await read(),/Öffnungsradius 1,6 cm/);
  await page.emulateMedia({reducedMotion:"reduce"});await press("Zurücksetzen");
  await frame.getByRole("button",{name:"Bewegen"}).waitFor();
  await canvas.press("ArrowLeft");await canvas.press("ArrowUp");
  assert.match(await read(),/Exponent 0,55.*2,6 cm/);
  await snap("profil");await bounds();
  if(ctx.size==="desktop"){
    const b=await canvas.boundingBox();
    const device=await page.context().newCDPSession(page);
    try{
      // One flick, no intermediate move event.
      for(const [type,buttons,y] of [["mousePressed",1,163],["mouseReleased",0,199]])
        await device.send("Input.dispatchMouseEvent",{type,buttons,button:"left",
          x:b.x+b.width*39/760,y:b.y+b.height*y/400,clickCount:1});
    }finally{await device.detach();}
    assert.match(await read(),/Schnitt bei 2 cm/);
  }
}
