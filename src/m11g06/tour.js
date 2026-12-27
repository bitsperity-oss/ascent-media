import { worksheet,attempt,proceed } from "../../tools/math/worksheet.js";
import { dial } from "../../tools/math/scale.js";
export default async function(ctx){
  const {frame,bounds,assert,snap}=ctx;
  await worksheet(ctx,[{mistake:{height:"-5-t",image:"2|2|-3",dir:"1|0|-1"},answer:{height:"-(5-t)",image:"2|2|-3",dir:"1|0|1"}}]);
  await proceed(frame);
  await dial(frame,"Spiegelhöhe bei x = 0",-5);await dial(frame,"Spiegelhöhe bei x = 2",-3);
  await attempt(frame,{touch:"5|2|0"});
  assert.match(await frame.locator(".result:visible").innerText(),/Treffpunkt/);
  await dial(frame,"Kontakt bei x",5);await attempt(frame,{touch:"5|2|0"});
  await bounds();await snap("bild");await proceed(frame);
  await dial(frame,"Beginn",0);await dial(frame,"Ende",5);
  await attempt(frame,{limit:"inside"});await bounds();await snap("zeit");await proceed(frame);
  await worksheet(ctx,[{mistake:{high:"t-3.5",time:5,new:"5|2|0"},answer:{high:"3-(5-t)",time:"7/2",new:"3,5|2|1,5"}}]);
}
