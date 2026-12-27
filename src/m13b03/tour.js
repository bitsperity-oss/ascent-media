import { worksheet,attempt,proceed } from "../../tools/math/worksheet.js";
import { drag } from "../../tools/math/drag.js";
import { dial } from "../../tools/math/scale.js";
export default async function(ctx){
  const {frame,assert,snap,bounds}=ctx;
  const report=async pattern=>{
    await attempt(frame,{why:"rim"});
    assert.match(await frame.locator(".result:visible").innerText(),pattern);
  };
  await report(/Prüfe zuerst/);
  await drag(ctx,[308,78],[340,78]);
  await report(/Rand stimmt/);
  await drag(ctx,[275,199],[302,199]);
  await report(/Profil stimmt/);
  await drag(ctx,[39,245],[39,78]);
  assert.equal(await frame.getByRole("slider",{name:"Schnitt x"}).inputValue(),"16");
  await dial(frame,"Schnitt x",15);await dial(frame,"Schnitt x",16);
  await snap("profil");await bounds();
  await worksheet(ctx,[{mistake:{why:"middle"},answer:{why:"rim"}}]);await proceed(frame);
  await worksheet(ctx,[{mistake:{area:"2pi",F:"x",V:"16pi"},answer:{area:"4pi",F:"0,5x²",V:"16π/2"}},
    {mistake:{part:"1/2",more:"4pi"},answer:{part:".25",more:"6pi"}}]);
  await ctx.page.emulateMedia({reducedMotion:"reduce"});
  await frame.locator(".illustration canvas").scrollIntoViewIfNeeded();
  await snap("voll");
}
