import { attempt,proceed,worksheet } from "../../tools/math/worksheet.js";
import { dial } from "../../tools/math/scale.js";

export default async function(ctx){
  const {frame,size,assert,snap,bounds}=ctx;
  await attempt(frame,{four:1,six:1});
  assert.equal(await frame.locator(".workpad:visible [data-check=retry]").count(),1);
  const k=size==="phone"?2:1;
  await dial(frame,"Abschnitte am Lineal",12*k);
  assert.equal(await frame.locator(".workpad:visible [data-check=ok]").count(),0);
  await attempt(frame,{four:3*k,six:2*k});
  await bounds();await snap("passend");await proceed(frame);
  await worksheet(ctx,[
    {mistake:{all:["a","c"],least:24,why:"third"},answer:{all:["b","e","d"],least:12,why:"second"}},
    {mistake:{d:12,left:9,right:10},answer:{d:24*k,left:9*k,right:20*k}}
  ]);
}
