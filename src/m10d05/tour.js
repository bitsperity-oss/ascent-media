import { attempt,proceed,worksheet } from "../../tools/math/worksheet.js";
export default async function(ctx){
  const {frame,size,snap,assert}=ctx;
  async function pick(name,values){
    for(const v of values){
      const b=frame.getByRole("button",{name:name+" = "+String(v).replace("-","−"),exact:true});
      if(size==="phone")await b.tap();else await b.press("Space");
    }
  }
  await pick("z",[4,8]);await attempt(frame,{formula:"z²-13z+36"});
  assert.match(await frame.locator(".result:visible").innerText(),/ungleich null/);
  await pick("z",[8,9]);await attempt(frame,{});await proceed(frame);
  await pick("x",[2,3]);await attempt(frame,{sqrt:"one"});
  assert.match(await frame.locator(".result:visible").innerText(),/Gegenzahl/);
  await pick("x",[-2,-3]);await attempt(frame,{sqrt:"equation"});
  await frame.locator(".spot-map").scrollIntoViewIfNeeded();
  await snap("rueckweg");await proceed(frame);
  await worksheet(ctx,[{mistake:{all:"0",zero:2,neg:2,x:"0;-2;2"},answer:{all:"{-4;0}",zero:1,neg:0,x:0}}]);
}
