import { worksheet,attempt,proceed } from "../../tools/math/worksheet.js";
import { dial } from "../../tools/math/scale.js";
export default async function(ctx){
  const {assert,frame,snap}=ctx;
  await worksheet(ctx,[{mistake:{u:"30/25",o:"55/25",delta:1},answer:{u:"30/125",o:"11/25",delta:"1/5"}}]);
  await proceed(frame);
  for(const [n,message] of [[100,/genau 0,01/],[102,/Streifen weniger/]]){
    await dial(frame,"Anzahl n",n);
    await attempt(frame,{selected:"1/101",previous:"1/100"});
    assert.match(await frame.locator(".result:visible").innerText(),message);
    await snap("wert"+n);
  }
  await dial(frame,"Anzahl n",101);
  await attempt(frame,{});await snap("minimum");await proceed(frame);
  await worksheet(ctx,[{mistake:{rule:"zero",needed:50},answer:{rule:"half",needed:51}}]);
}
