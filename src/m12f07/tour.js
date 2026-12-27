import { worksheet } from "../../tools/math/worksheet.js";
import { nextCase } from "../../tools/math/next-case.js";

export default nextCase(ctx=>worksheet(ctx,[{mistake:{where:1,height:"x²-x",area:"-1/6"},answer:{where:"1;0",height:"x(1-x)",area:"1/2-1/3"}}]),
  {mistake:{top:"f",net:"5/6",area:"-5/6"},answer:{top:"g",net:"-5/6",area:"5/6"}});
