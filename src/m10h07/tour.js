import { dial } from "../../tools/math/scale.js";
import { nextCase } from "../../tools/math/next-case.js";
import { attempt } from "../../tools/math/worksheet.js";
export default nextCase(async({frame,snap,assert,bounds})=>{
  await attempt(frame,{mean:2,variance:4,sd:2,seen:"never"});
  assert.match(await frame.locator(".result:visible").innerText(),/Strecken/);
  await dial(frame,"Abstand von 0",2);await dial(frame,"Abstand von 4",2);
  await attempt(frame,{variance:2,seen:"half"});
  assert.ok(await frame.locator("[data-check=retry]").count());
  await attempt(frame,{variance:4,seen:"never"});
  await snap("mitte");await bounds();
},{mistake:{m:"2,5",v:4,s:2},answer:{m:2,v:2,s:"1,414"}});
