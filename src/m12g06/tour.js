import { worksheet } from "../../tools/math/worksheet.js";
import { nextCase } from "../../tools/math/next-case.js";

export default nextCase(ctx=>worksheet(ctx,[{mistake:{dot:0,angle:90,n:"0|0|2",area:-2,height:"negative"},answer:{dot:0,angle:"90°",n:"0|0|-2",area:2,height:"side"}}]),
  {mistake:{dot:0,angle:90,n:"0|0|3",area:3,height:2},answer:{dot:3,angle:45,n:"0|0|3",area:3,height:1}});
