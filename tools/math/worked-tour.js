import {attempt,proceed} from "../../tools/math/worksheet.js";

// Play an authored construction with touch and keyboard. The resulting
// clip must fit the screen and follow the current answer and motion mode.
export function workedTour({assert,bounds,frame,snap,size}){
  const panel=frame.locator(".workpad:visible"),result=panel.locator(".result");
  const tiles=frame.locator(".spot-map button");
  const held=async()=>frame.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
  async function pick(...places){
    for(const id of places){
      const button=frame.getByRole("button",{name:new RegExp("^"+id+" ·")});
      if(size==="phone")await button.tap();else await button.press("Space");
    }
    await held();
  }
  async function answer(values,expected=/gezeigt/){
    await attempt(frame,values);
    if(expected instanceof RegExp){
      await result.waitFor();
      assert.match(await result.innerText(),expected);
    }else assert.equal(await panel.locator("[data-check=retry]").count(),expected);
    await bounds();
  }
  async function see(name,next=true,labels){
    const graphic=result.locator("canvas");
    await graphic.waitFor();
    const calm=await frame.evaluate(()=>matchMedia("(prefers-reduced-motion: reduce)").matches);
    const slider=result.getByRole("slider",{name:"Zeit der Erklärung"});
    if(calm)await slider.waitFor({state:"hidden"});
    else{
      await slider.waitFor();
      await slider.evaluate(range=>{
        range.value=range.max;
        range.dispatchEvent(new Event("input",{bubbles:true}));
      });
    }
    await held();
    if(labels)assert.match(await graphic.getAttribute("aria-label"),labels);
    assert.ok(await graphic.evaluate(c=>c.getBoundingClientRect().top>=-1&&c.getBoundingClientRect().bottom<=innerHeight+1),"Verdeckte Erklärung · "+name);
    await snap(name);
    if(next)await proceed(frame);
  }
  return {panel,result,tiles,held,pick,answer,see};
}
