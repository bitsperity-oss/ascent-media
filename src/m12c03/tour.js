import { worksheet,attempt,proceed } from "../../tools/math/worksheet.js";
import { dial } from "../../tools/math/scale.js";
import { drag } from "../../tools/math/drag.js";
export default async function(ctx){
  const {frame,snap,assert}=ctx;
  await dial(frame,"Faktor a",0);
  await attempt(frame,{factor:4,result:"2(x-1)^2+2"});
  assert.match(await frame.locator(".workpad:visible").innerText(),/Konstanten/);
  await drag(ctx,[480,222],[480,95]);
  assert.equal(await frame.getByRole("slider").inputValue(),"8");
  await snap("treffer");
  await attempt(frame,{factor:4,result:"2x^2-4x+4"});await proceed(frame);
  await worksheet(ctx,[{mistake:{roots:"-2;2",same:"min"},answer:{roots:"3; -1",same:"fixed"}},
    {mistake:{pos:2,neg:1,reason:"hit"},answer:{pos:0,neg:2,reason:"sign"}}]);
}
