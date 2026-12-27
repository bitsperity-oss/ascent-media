import { attempt,proceed,worksheet } from "../../tools/math/worksheet.js";
import { place3 } from "../../tools/math/place3.js";
import { plane } from "../../shared/math/models/plane.js";

export default async function(ctx){
  const {frame,assert,snap,bounds}=ctx;
  const g=plane([-1,7],[-.8,3.8],[84,24,592,340],true);
  const mark=q=>place3(ctx,{project:p=>g.point(...p)},q,{fixed:true});
  for(const q of [[0,0],[6,0],[0,3]])await mark(q);
  await attempt(frame,{});await bounds();await snap("ecken");await proceed(frame);
  for(const q of [[3,1],[0,1.5],[3,0]])await mark(q);
  await attempt(frame,{});assert.ok(await frame.locator("[data-check=retry]").count());
  await frame.getByRole("button",{name:"D",exact:true}).click();
  await mark([3,1.5]);await attempt(frame,{});await bounds();
  await frame.locator(".coord-plane").scrollIntoViewIfNeeded();await snap("faeden");await proceed(frame);
  await mark([2,1]);await attempt(frame,{t:"2/3"});
  await frame.locator(".coord-plane").scrollIntoViewIfNeeded();await snap("schwerpunkt");await proceed(frame);
  await worksheet(ctx,[{mistake:{cs:"2|2",sf:"1|1",k:"2/3",why:"x"},answer:{cs:"(2 | -2)",sf:"1;-1",k:2,why:"same"}}]);
}
