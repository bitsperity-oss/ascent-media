import { worksheet } from "../../tools/math/worksheet.js";
export default async function(ctx){
  const {frame,assert}=ctx;
  const scratch=frame.getByRole("textbox",{name:"Eigene Rechnung"});
  await scratch.fill("exp(−0,1)");await scratch.press("Enter");
  assert.match(await frame.locator(".calc-strip output").innerText(),/0,904837/);
  await worksheet(ctx,[
    {mistake:{u:"1,1",a:"0,905",v:"0,9",b:"1,105"},answer:{u:"9/10",a:"1/exp(0,1)",v:"1,1",b:"1,105171"}},
    {mistake:{left:"0,005",right:"0,005",accept:"both"},answer:{left:"exp(-0.1)-0.9",right:"0,00517",accept:"left"}},
    {mistake:{out:".0058",inside:".0042",min:"-0,1",max:"0,1",why:"same"},answer:{out:"0,00583",inside:"exp(.09)-1.09",min:"-1/10",max:"9/100",why:"sign"}}
  ]);
}
