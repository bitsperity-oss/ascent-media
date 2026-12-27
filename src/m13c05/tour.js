import { drag } from "../../tools/math/drag.js";
import { dial } from "../../tools/math/scale.js";
import { worksheet,attempt,proceed } from "../../tools/math/worksheet.js";
export default async function(ctx){
  const {frame,assert,snap,bounds}=ctx;
  const row=B=>frame.getByRole("button",{name:"Zeile "+B,exact:true});
  await attempt(frame,{eq:"80"});
  assert.match(await frame.locator(".result:visible").innerText(),/Zeile B = 0/);
  await drag(ctx,[680,178],[680,195]);
  assert.equal(await frame.getByRole("slider",{name:"B = 0"}).inputValue(),"0");
  await row(20).click();await dial(frame,"B = 20",3);
  await drag(ctx,[221,220],[221,220]);
  assert.equal(await row(40).getAttribute("aria-pressed"),"true");
  await drag(ctx,[680,178],[680,126]);
  assert.equal(await frame.getByRole("slider",{name:"B = 40"}).inputValue(),"4");
  await row(60).press("Space");await dial(frame,"B = 60",3);
  await row(80).click();await dial(frame,"B = 80",0);
  await row(100).click();await drag(ctx,[680,178],[680,282]);
  await snap("feld");await bounds();
  await worksheet(ctx,[{mistake:{eq:"80"},answer:{eq:"{80;0}"}}]);
  await proceed(frame);
  await worksheet(ctx,[{mistake:{d:".1-B/800",B:80,top:0,argument:"point"},
    answer:{d:"1/10-2B/800",B:40,top:2,argument:"signs"}}]);
  await ctx.page.emulateMedia({reducedMotion:"reduce"});
  await frame.locator(".illustration canvas").scrollIntoViewIfNeeded();
  await snap("rate");
}
