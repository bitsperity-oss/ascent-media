import { attempt } from "../../tools/math/worksheet.js";
import { dial } from "../../tools/math/scale.js";
import { viewDrawing } from "../../tools/math/board.js";
import { nextCase } from "../../tools/math/next-case.js";

async function first(ctx){
  const {frame,assert}=ctx;
  await dial(frame,"Beginn",2);await dial(frame,"Ende",3);
  await attempt(frame,{left:"yes",right:"yes",why:"both"});
  assert.equal(await frame.locator("[data-check=retry]").count(),3);
  await attempt(frame,{left:"no",right:"no",why:"opposite"});
  await viewDrawing(ctx,"offen");
}
export default nextCase(first,{mistake:{lo:1,hi:4,ends:"no",outside:"negative"},answer:{lo:-1,hi:4,ends:"yes",outside:"same"}});
