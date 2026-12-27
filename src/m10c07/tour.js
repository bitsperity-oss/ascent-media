import { draw,viewDrawing } from "../../tools/math/board.js";
import { attempt,proceed,worksheet } from "../../tools/math/worksheet.js";
export default async function(ctx){
  const {frame,size,assert}=ctx;
  await draw(frame,["circle","A","B"],["circle","B","A"],["cross",0,1]);
  await attempt(frame,{direction:"half"});
  assert.match(await frame.locator(".result:visible").innerText(),/fünf Zentimeter/);
  const mobile=size==="phone";
  await draw(frame,["line",mobile?"C":"A",mobile?"A":"C"],["radius","A",5],["cross",2,3]);
  const target=mobile?"E":"F";
  await draw(frame,["segment",target,"A"]);
  await attempt(frame,{direction:"third"});
  assert.match(await frame.locator(".result:visible").innerText(),/noch B/);
  await draw(frame,["segment","B",target]);
  await attempt(frame,{});await viewDrawing(ctx,"peilung");await proceed(frame);
  await worksheet(ctx,[
    {mistake:{rule:"pyth",square:89,distance:"sqrt(89)"},answer:{rule:"cos",square:49,distance:7}},
    {mistake:{angle:"141,8",other:"38,2",order:"both"},answer:{angle:mobile?"38,2":"asin(5*sin(60)/7)",other:"141,8",order:"small"}}
  ]);
}
