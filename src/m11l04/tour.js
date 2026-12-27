import { attempt,proceed,worksheet } from "../../tools/math/worksheet.js";
import { argument } from "../../tools/math/argument.js";
import { dial } from "../../tools/math/scale.js";
export default async function(ctx){
  const {assert,frame,size,page,bounds,snap}=ctx;
  await dial(frame,"Bestand",20);
  await attempt(frame,{at:4});
  assert.match(await frame.locator(".result.issue").innerText(),/linke Rand/);
  const c=frame.locator(".illustration canvas").first();
  await c.scrollIntoViewIfNeeded();
  const box=await c.boundingBox();
  const x=box.x+box.width*85/760,y=box.y+box.height*.71;
  if(size==="phone")await page.touchscreen.tap(x,y);
  else await page.mouse.click(x,y);
  assert.equal(await frame.getByRole("slider",{name:"Rate",exact:true}).inputValue(),"0");
  assert.equal(await frame.getByRole("slider",{name:"Bestand",exact:true}).inputValue(),"20");
  await attempt(frame,{at:0});await bounds();await snap("maxima");await proceed(frame);
  await argument(ctx,{bad:"mistake",reason:/waagerechte Tangente/,
    order:["square","derivative","right","peak","finish"],
    free:"V(t) = 10 − (t−2)² ≤ 10 mit Gleichheit bei 2. V′ = 4−2t fällt, hat rechtsseitig bei null den größten Wert 4. V′(2) = 0 ist kleiner."});
  await proceed(frame);
  await worksheet(ctx,[{mistake:{inlet:0,know:"off"},answer:{inlet:3,know:"same"}}]);
}
