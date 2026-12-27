import { worksheet,attempt,proceed } from "../../tools/math/worksheet.js";
import { dial } from "../../tools/math/scale.js";
import { drag } from "../../tools/math/drag.js";
export default async function(ctx){
  const {frame,snap,bounds,assert}=ctx;
  await worksheet(ctx,[{mistake:{net:4,test:"all"},answer:{net:7,test:"linear"}}]);
  await proceed(frame);
  await attempt(frame,{loss:1,positive:8});
  assert.match(await frame.locator(".result:visible").innerText(),/Streifen A/);
  await frame.evaluate(()=>{
    const c=document.querySelector(".illustration canvas");
    const ys=[];
    window.gestureY=ys;
    for(const ev of ["pointerdown","pointermove"])c.addEventListener(ev,e=>{
      if(e.buttons===1)ys.push(c.getBoundingClientRect().y);
    });
  });
  await drag(ctx,[154,213],[154,291]);
  const ys=await frame.evaluate(()=>window.gestureY);
  assert.ok(ys.length>1&&Math.max(...ys)-Math.min(...ys)<1,"Bild bewegt sich beim Ziehen");
  assert.equal(await frame.locator(".content").evaluate(c=>c.style.minHeight),"");
  assert.equal(await frame.getByRole("slider",{name:"A",exact:true}).inputValue(),"-1");
  await dial(frame,"B",1);await dial(frame,"C",7);
  await attempt(frame,{loss:".5",positive:"15/2"});
  assert.match(await frame.locator(".result:visible").innerText(),/gezeigt/);
  await snap("strom");await bounds();
}
