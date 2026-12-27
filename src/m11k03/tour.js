import { attempt,proceed,worksheet } from "../../tools/math/worksheet.js";
import { dial } from "../../tools/math/scale.js";
export default async function(ctx){
  const {frame,size,page,bounds,assert,snap}=ctx;
  for(const [i,heights] of [[0,1,4,9],[1,4,9,16]].entries()){
    await attempt(frame,{sum:i?"30/16":"14/16"});
    assert.match(await frame.locator(".result:visible").innerText(),/Streifen 1/);
    const canvas=frame.locator(".illustration canvas");
    await canvas.scrollIntoViewIfNeeded();
    const r=await canvas.boundingBox();
    for(const [j,h] of heights.entries()){
      const x=r.x+r.width*(93+585*(j+.5)/4)/760,y=r.y+r.height*(323-257*h/16)/400;
      if(j===1)await dial(frame,"Streifen 2",h);
      else if(size==="phone")await page.touchscreen.tap(x,y);
      else await page.mouse.click(x,y);
      assert.equal(await frame.getByRole("slider",{name:"Streifen "+(j+1)}).inputValue(),String(h));
    }
    await attempt(frame,{sum:i?"30/16":"14/16"});
    assert.ok(await frame.locator(".workpad:visible [data-check=retry]").count());
    await attempt(frame,{sum:i?"15/32":"14/64"});
    await bounds();await snap("aufbau"+i);await proceed(frame);
  }
  await worksheet(ctx,[{mistake:{gap:"1/8",why:"mid",guarantee:"exact"},answer:{gap:"1/4",why:"order",guarantee:"bound"}}]);
}
