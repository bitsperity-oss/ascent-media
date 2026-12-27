import { attempt,proceed,worksheet } from "../../tools/math/worksheet.js";

export default async function(ctx){
  const {assert,frame,page,snap}=ctx;
  const alt=()=>frame.locator(".illustration canvas").getAttribute("aria-label");
  await attempt(frame,{edge:1,shade:0,prediction:"yes"});
  assert.match(await alt(),/verdeckt/);
  await page.emulateMedia({reducedMotion:"reduce"});
  await attempt(frame,{prediction:"no"});
  assert.match(await alt(),/32 von 80/);
  await frame.locator(".illustration").scrollIntoViewIfNeeded();
  await snap("aufgedeckt");await proceed(frame);
  await worksheet(ctx,[
    {mistake:{all:65,error:25},answer:{all:50,error:40}},
    {mistake:{r:10,s:10,chance:"1/2",draw:"first"},answer:{r:4,s:16,chance:"1/5",draw:"uniform"}}
  ]);
  await frame.locator(".illustration").scrollIntoViewIfNeeded();
  await snap("ziehung");
}
