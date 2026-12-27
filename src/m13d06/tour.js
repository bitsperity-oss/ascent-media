import { worksheet } from "../../tools/math/worksheet.js";
import { nextCase } from "../../tools/math/next-case.js";

export default nextCase(ctx=>worksheet(ctx,[{mistake:{a:150,b:150,flow:0,random:"equal"},
  answer:{a:100,b:200,flow:"0,1*200",random:"expected"}}]),
  {mistake:{a:200,b:120,flow:30,both:0},answer:{a:"3*320/8",b:200,flow:30,both:60}});
