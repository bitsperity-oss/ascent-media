import { worksheet,attempt,proceed } from "../../tools/math/worksheet.js";
import { drag } from "../../tools/math/drag.js";
import { dial } from "../../tools/math/scale.js";

export default async function(ctx){
  const {frame,assert,snap,bounds}=ctx;
  await worksheet(ctx,[
    {mistake:{area:12000,one:1200,max:12000},answer:{area:"30*40",one:"1200/1000",max:12}},
    {mistake:{V:"5h/6",space:"1,2",h:"4,17"},answer:{V:"1,2h",space:"10/12",h:"5000/1200"}}
  ]);
  await proceed(frame);
  await attempt(frame,{remain:5});
  assert.match(await frame.locator(".result:visible").innerText(),/gesamte Skala/);
  await drag(ctx,[569,206],[569,110]);
  await attempt(frame,{remain:7});
  assert.match(await frame.locator(".result:visible").innerText(),/Marke entspricht/);
  await dial(frame,"Marke für 5 l",25);
  await attempt(frame,{remain:7});
  await bounds();await snap("teilung");await proceed(frame);
  await worksheet(ctx,[{mistake:{delta:"0,04",when:"any"},answer:{delta:"1200*4,2-5000",when:"sides"}}]);
}
