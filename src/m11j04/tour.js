import { attempt,proceed,worksheet } from "../../tools/math/worksheet.js";
export default async function(ctx){
  const {frame,assert,snap,bounds}=ctx;
  await frame.getByLabel("Faktor",{exact:true}).fill("-1");
  await frame.getByRole("button",{name:"Anwenden"}).click();
  await attempt(frame,{claim:"no"});
  assert.match(await frame.locator(".result:visible").innerText(),/Widerspruch/);
  await frame.getByLabel("Umformung",{exact:true}).selectOption("scale");
  await frame.getByRole("button",{name:"Anwenden"}).click();
  await attempt(frame,{claim:"yes"});
  assert.ok(await frame.locator("[data-check=retry]").count());
  await attempt(frame,{claim:"no"});
  await bounds();await snap("widerspruch");await proceed(frame);
  await worksheet(ctx,[{mistake:{view:"equal",extra:"yes"},answer:{view:"parallel",extra:"no"}},
    {mistake:{rhs:0,kind:"all"},answer:{rhs:"12-2*6",kind:"single"}}]);
}
