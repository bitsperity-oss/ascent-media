import { attempt,proceed } from "../../tools/math/worksheet.js";
export default async function({assert,frame,snap,bounds}){
  await attempt(frame,{difference:2});
  const result=frame.locator(".result:visible");
  assert.match(await result.innerText(),/Hier stimmt/);
  const a=frame.getByRole("slider",{name:"Zahl a"});
  await a.press("Home");await a.press("ArrowRight");
  await attempt(frame,{difference:"5-2"});
  await frame.locator(".illustration").scrollIntoViewIfNeeded();
  await snap("gegenpaar");
  const b=frame.getByRole("slider",{name:"Zahl b"});
  await b.press("Home");
  await attempt(frame,{difference:1});
  assert.match(await result.innerText(),/Voraussetzung/);
  for(let i=0;i<4;i++)await b.press("ArrowRight");
  await attempt(frame,{difference:3});
  await proceed(frame);
  await attempt(frame,{side:"size",domain:"negative"});
  await attempt(frame,{side:"sign",domain:"positive"});
  await bounds();
  await snap("gleich");
}
