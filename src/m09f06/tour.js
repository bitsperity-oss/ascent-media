import { nextCase } from "../../tools/math/next-case.js";
import { attempt } from "../../tools/math/worksheet.js";
export default nextCase(async({frame,assert})=>{
  await attempt(frame,{part:"1/3",arc:"2π+12",area:"12π"});
  assert.equal(await frame.locator("[data-check=retry]").count(),3);
  await attempt(frame,{part:"1/6",arc:"6*pi/3",area:"36π/6"});
},{mistake:{radius:2,angle:"5π/2",share:"5/4"},answer:{radius:4,angle:"5π/4",share:"5/8"}});
