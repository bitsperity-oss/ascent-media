import { nextCase } from "../../tools/math/next-case.js";
import { worksheet } from "../../tools/math/worksheet.js";
export default nextCase(ctx=>worksheet(ctx,[{mistake:{d:"3x",type:"low",logic:"b"},answer:{d:"3*x*x",type:"rise",logic:"a"}}]),
  {mistake:{y:0,rate:"-3x^2",direction:"turn"},answer:{y:1,rate:"12x−3x²−12",direction:"drop"}});
