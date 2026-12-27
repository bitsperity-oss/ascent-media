import { attempt,proceed,worksheet } from "../../tools/math/worksheet.js";
import { dial } from "../../tools/math/scale.js";
export default async function(ctx){
  const {frame,assert,snap,bounds}=ctx;
  await attempt(frame,{match:"l",gap:1});
  assert.match(await frame.locator(".result:visible").innerText(),/Unsicherheit/);
  await dial(frame,"Untere Grenze",148);await dial(frame,"Obere Grenze",152);
  await attempt(frame,{});
  assert.equal(await frame.locator("[data-check=retry]").count(),2);
  await attempt(frame,{match:"neither",gap:"16-15,2"});
  await bounds();await snap("band");await proceed(frame);
  await worksheet(ctx,[{mistake:{min:3,max:3,scope:"forever"},answer:{min:"2,8",max:"3,2",scope:"smaller"}}]);
}
