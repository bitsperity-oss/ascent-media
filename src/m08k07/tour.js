import { nextCase } from "../../tools/math/next-case.js";
import { attempt } from "../../tools/math/worksheet.js";
import { viewDrawing } from "../../tools/math/board.js";
const initial=async function(ctx){
  const {frame,size,assert,bounds}=ctx;
  const cells=frame.locator(".blocks-tray button");
  const raise=async i=>{
    if(size==="phone")await cells.nth(i).tap();
    else await cells.nth(i).press("ArrowUp");
  };
  for(const i of [6,7,7,3,3,5,5])await raise(i);
  await attempt(frame,{o:4,v:8,why:"axes"});
  assert.match(await frame.locator(".result").innerText(),/zu weit/);
  await viewDrawing(ctx,"acht");
  if(size==="phone"){await raise(5);await raise(5);}
  else await cells.nth(5).press("Home");
  await raise(4);await raise(4);
  await attempt(frame,{o:8,v:4,why:"faces"});
  assert.equal(await frame.locator("[data-check=retry]").count(),3);
  await attempt(frame,{o:"2*2",v:"2³",why:"axes"});
  assert.match(await frame.locator(".result").innerText(),/gezeigt/);
  await viewDrawing(ctx,"wuerfel");await bounds();
}

export default nextCase(initial,{
  "mistake": {
    "o": 120,
    "v": 36
  },
  "answer": {
    "o": "40*3²",
    "v": "12*3³"
  }
});
