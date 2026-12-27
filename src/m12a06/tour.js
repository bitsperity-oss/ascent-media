import { attempt,proceed } from "../../tools/math/worksheet.js";
import { argument } from "../../tools/math/argument.js";
export default async function(ctx){
  const {assert,page,frame,snap,size,bounds}=ctx;
  await attempt(frame,{first:"1|0",second:"0|1",limit:"swap"});
  assert.ok(await frame.locator("[data-check=retry]").count()>=2);
  if(size==="phone"){
    for(const [name,x,y] of [["P",360.5,144],["Q",415,198.5]]){
      await frame.getByRole("button",{name,exact:true}).click();
      const c=frame.locator(".coord-plane");await c.scrollIntoViewIfNeeded();
      const r=await c.boundingBox();
      await page.touchscreen.tap(r.x+r.width*x/760,r.y+r.height*y/400);
    }
    await attempt(frame,{limit:"correct"});
  }else await attempt(frame,{first:"(0|2/2)",second:"1 | 0",limit:"correct"});
  await bounds();await snap("anker");await proceed(frame);
  await argument(ctx,{bad:"off",reason:/eins/,order:["positive","sequence","limit","output","finish"],
    free:"Kein t erfüllt eᵗ = 0, denn jede solche Potenz ist positiv. Für e⁻ⁿ → 0 gilt ln(e⁻ⁿ) = −n → −∞. Daher gibt es auch keine stetige Ergänzung."});
}
