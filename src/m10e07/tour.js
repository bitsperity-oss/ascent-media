import { attempt } from "../../tools/math/worksheet.js";
import { dial } from "../../tools/math/scale.js";
import { nextCase } from "../../tools/math/next-case.js";
import { viewDrawing } from "../../tools/math/board.js";
export default nextCase(async ctx=>{
  const {frame,assert}=ctx;
  await attempt(frame,{x:"2",back:"both"});
  assert.equal(await frame.locator("[data-check=retry]").count(),2);
  await attempt(frame,{x:"2;-2",back:"half"});
  assert.match(await frame.locator(".result:visible").innerText(),/Waagerechten/);
  await dial(frame,"Testhöhe",4);
  await attempt(frame,{});
  await viewDrawing(ctx,"doppelbild");
},{mistake:{all:"4",rule:"1+y"},answer:{all:"4;-2",rule:"1-y"}});
