import { worksheet,attempt,proceed } from "../../tools/math/worksheet.js";
export default async function(ctx){
  const {frame,size,assert,snap,bounds}=ctx;
  await worksheet(ctx,[{mistake:{first:"3x²",second:"6x",site:1},answer:{first:"3(x-1)(x+1)",second:"6x",site:0}}]);
  await proceed(frame);
  const keys=frame.locator(".spot-map button");
  await keys.first().click();await keys.last().click();
  await attempt(frame,{bend:"same"});
  assert.match(await frame.locator(".result:visible").innerText(),/negative Zahl/);
  await keys.first().click();await attempt(frame,{bend:"down"});await bounds();await snap("wechsel");await proceed(frame);
  await worksheet(ctx,[{mistake:{place:"1|-2",slope:0},answer:{place:"0|0",slope:-3}},
    {mistake:{t:"0|0",line:"y=3x",gap:"x²"},answer:{t:size==="phone"?"-1|3":"1/2|-1,5",line:"3x+y=0",gap:"x*x*x"}}]);
}
