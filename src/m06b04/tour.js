import { attempt,proceed,worksheet } from "../../tools/math/worksheet.js";
import { dial } from "../../tools/math/scale.js";

export default async function(ctx){
  const {frame,assert,snap,bounds}=ctx;
  await worksheet(ctx,[{answer:{marks:3},mistake:{marks:4}}]);
  await proceed(frame);
  await attempt(frame,{whole:1,left:3});
  assert.match(await frame.locator(".result:visible").innerText(),/Setze den Ring/);
  const a=frame.locator(".illustration canvas"),b=await a.boundingBox();
  await a.click({position:{x:b.width*602/760,y:b.height*188/400}});
  assert.equal(await frame.getByRole("slider").inputValue(),"7");
  await attempt(frame,{whole:1,left:2});
  assert.equal(await frame.locator(".workpad:visible [data-check=retry]").count(),1);
  await attempt(frame,{left:3});
  await snap("sieben");
  await bounds();
  await proceed(frame);
  await attempt(frame,{direction:"l",result:"5/4"});
  assert.match(await frame.locator(".result:visible").innerText(),/Verschiebe/);
  await dial(frame,"Ring am Seil",5);
  await worksheet(ctx,[{mistake:{direction:"r",result:"6/4"},answer:{direction:"l",result:"5/4"}}]);
}
