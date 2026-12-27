import { attempt,proceed,worksheet } from "../../tools/math/worksheet.js";
import { dial } from "../../tools/math/scale.js";
import { viewDrawing } from "../../tools/math/board.js";
export default async function(ctx){
  const {frame,assert,size}=ctx;
  await dial(frame,"Senkrechte",2);await dial(frame,"Waagerechte",3);
  await attempt(frame,{center:"3|2",on:"no"});
  assert.match(await frame.locator(".result:visible").innerText(),/Beide Zahlen/);
  const c=frame.locator(".illustration canvas");
  await c.scrollIntoViewIfNeeded();
  const r=await c.boundingBox();
  const position={x:(64+5*57.6)*r.width/760,y:33*r.height/400};
  if(size==="phone")await c.tap({position});else await c.click({position});
  assert.equal(await frame.getByRole("slider",{name:"Senkrechte"}).inputValue(),"3");
  await dial(frame,"Waagerechte",2);
  await attempt(frame,{});
  await viewDrawing(ctx,"zentrum");await proceed(frame);
  await worksheet(ctx,[{mistake:{l:"5/2",r:"1,5",mid:2,general:"one"},answer:{l:"3/2",r:"2,5",mid:2,general:"all"}}]);
  await viewDrawing(ctx,"punkte");
}
