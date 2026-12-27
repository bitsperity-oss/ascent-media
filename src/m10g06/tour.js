import { nextCase } from "../../tools/math/next-case.js";
import { attempt } from "../../tools/math/worksheet.js";
import { viewDrawing } from "../../tools/math/board.js";
export default nextCase(async ctx=>{
  const {frame,size,assert}=ctx;
  const cells=frame.locator(".spot-map button");
  await cells.first().click();
  await attempt(frame,{wet:75,wind:60,overall:20});
  assert.match(await frame.locator(".result:visible").innerText(),/Windtage sind verdeckt/);
  await cells.first().click();
  if(size==="phone")await cells.nth(1).tap();else await cells.nth(1).press("Space");
  await cells.nth(3).click();
  assert.match(await frame.locator(".condition-note").innerText(),/25 von 100/);
  await attempt(frame,{});
  assert.equal(await frame.locator("[data-check=retry]").count(),2);
  await attempt(frame,{wet:60,wind:75});
  await viewDrawing(ctx,"wind");
},{mistake:{ridge:60,red:80,all:30},answer:{ridge:80,red:60,all:"37,5"}});
