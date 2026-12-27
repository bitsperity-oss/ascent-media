import { attempt,proceed } from "../../tools/math/worksheet.js";
import { viewDrawing } from "../../tools/math/board.js";
export default async function(ctx){
  const {frame,assert,bounds}=ctx;
  async function add(path,value){
    const select=frame.locator(".branch-tools select");
    await select.first().selectOption(path.slice(0,-1));
    await select.last().selectOption(path.at(-1));
    await frame.locator(".branch-tools input").fill(value);
    await frame.getByRole("button",{name:"Ast zeichnen"}).click();
  }
  await add("GR","1/2");
  assert.match(await frame.locator(".branch-tools p").innerText(),/zuerst/);
  await add("R","4/7");await add("G","3/7");await add("RR","3/6");
  await add("RG","3/7");
  await attempt(frame,{event:["GR"]});
  assert.match(await frame.locator(".result:visible").innerText(),/Nach Rot/);
  await add("RG","1/2");await add("GR","4/6");
  await attempt(frame,{event:["RG","GR"]});
  assert.match(await frame.locator(".result:visible").innerText(),/fehlt/);
  await add("GG","2/6");
  await attempt(frame,{event:["RG","GR"]});
  assert.match(await frame.locator(".result:visible").innerText(),/gezeigt/);
  await viewDrawing(ctx,"baum");await bounds();
  await proceed(frame);
  await attempt(frame,{rg:"3/6",gr:"4/6",rule:"equal",p:"2/7"});
  assert.equal(await frame.locator("[data-check=retry]").count(),4);
  await attempt(frame,{rg:"4/7*3/6",gr:"12/42",rule:"alone",p:"4/7"});
  assert.match(await frame.locator(".result:visible").innerText(),/gezeigt/);
  await viewDrawing(ctx,"beide");await bounds();
}
