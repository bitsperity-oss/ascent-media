import { attempt,proceed,worksheet } from "../../tools/math/worksheet.js";
export default async function(ctx){
  const {frame,assert,snap,bounds}=ctx;
  const pick=(a,b)=>frame.locator('[data-cell="'+a+','+b+'"]').click();
  await pick(6,2);await attempt(frame,{a:6,cross:1});
  assert.match(await frame.locator(".result:visible").innerText(),/ergibt 8/);
  await pick(6,2);await pick(6,1);
  await attempt(frame,{});assert.match(await frame.locator(".result:visible").innerText(),/Zeilen/);
  for(let i=1;i<=5;i++)await pick(i,7-i);
  await attempt(frame,{});await bounds();await snap("schnitt");await proceed(frame);
  await worksheet(ctx,[
    {mistake:{both:"1/6",product:"1/36",given:"1/36",test:"fair"},answer:{both:"1/36",product:"(6/36)*(1/6)",given:"1/6",test:"same"}},
    {mistake:{all:"1/6",row:"1/6",case:"a"},answer:{all:"5/36",row:"1/6",case:"b"}}
  ]);
}
