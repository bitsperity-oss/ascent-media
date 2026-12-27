import { worksheet,attempt,proceed } from "../../tools/math/worksheet.js";

export default async function(ctx){
  const {size,page,frame,assert,snap,bounds}=ctx;
  async function pick(i,keys=false){
    const c=frame.locator(".spot-map canvas"),b=frame.locator(".spot-map button").nth(i);
    await c.scrollIntoViewIfNeeded();
    const r=await c.boundingBox(),v=await b.boundingBox();
    const x=r.x+[250,570,410][i]*r.width/820,y=r.y+(i===2?467:270)*r.height/536;
    assert.ok(Math.abs((v.x+v.width/2)-x)<1&&Math.abs((v.y+v.height/2)-y)<1);
    if(keys)await b.press("Space");
    else if(size==="phone")await page.touchscreen.tap(x,y);
    else await page.mouse.click(x,y);
    assert.equal(await b.getAttribute("aria-pressed"),"true");
  }
  for(const [i,[keep,m,y]] of [[0,"(1+2)/2","0,25"],[1,"1,25","−7/16"],[1,"11/8","121/64-2"]].entries()){
    const panel=frame.locator(".workpad:visible");
    if(i===0){
      await pick(2);await attempt(frame,{m:"0,5",y:"1/4"});
      assert.equal(await panel.locator("[data-check=retry]").count(),1);
      await attempt(frame,{m,y});
      assert.match(await panel.locator(".result").innerText(),/ungleich null/);
    }
    await pick(1-keep);
    await attempt(frame,{m,y});
    assert.match(await panel.locator(".result").innerText(),/dasselbe Vorzeichen/);
    await pick(keep,i===1);await attempt(frame,{});
    assert.match(await panel.locator(".result").innerText(),/Mit Hilfe gezeigt/);
    await frame.locator(".spot-map canvas").scrollIntoViewIfNeeded();await snap("schnitt"+i);
    await bounds();await proceed(frame);
  }
  await worksheet(ctx,[{mistake:{a:"1,25",b:"3/2",center:"1,375",unique:"only"},answer:{a:"1,375",b:"3/2",center:"23/16",unique:"yes"}}]);
}
