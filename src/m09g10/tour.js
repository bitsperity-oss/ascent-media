import { nextCase } from "../../tools/math/next-case.js";
import { attempt } from "../../tools/math/worksheet.js";
export default nextCase(async({frame,assert})=>{
  await attempt(frame,{share:1,half:"1/2",general:"uG",proof:"cyl"});
  assert.equal(await frame.locator("[data-check=retry]").count(),4);
  await attempt(frame,{share:"1/3",half:"1/4",general:"Gu^2",proof:"pyr"});
},{mistake:{u:"1/3",face:6,V:6},answer:{u:"6/9",face:24,V:48}});
