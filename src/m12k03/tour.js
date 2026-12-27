import { attempt,proceed,worksheet } from "../../tools/math/worksheet.js";

export default async function(ctx){
  const {assert,frame,page,snap}=ctx;
  await attempt(frame,{claim:"equal",why:"axis"});
  assert.match(await frame.locator(".result:visible").innerText(),/verdeckt/);
  await page.emulateMedia({reducedMotion:"reduce"});
  await attempt(frame,{claim:"coin",why:"area"});
  await frame.locator(".illustration").scrollIntoViewIfNeeded();
  await snap("vergleich");await proceed(frame);
  await worksheet(ctx,[
    {mistake:{total:11,hits:1,px:"1/11",py:"1/2"},answer:{total:"2^10",hits:"252",px:"252/1024",py:0}},
    {mistake:{low:5,high:6,bound:"yes"},answer:{low:"4,5",high:"5,5",bound:"open"}}
  ]);
}
