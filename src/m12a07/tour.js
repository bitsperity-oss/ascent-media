import { worksheet } from "../../tools/math/worksheet.js";
import { nextCase } from "../../tools/math/next-case.js";
export default nextCase(ctx=>worksheet(ctx,[{mistake:{m:0,line:"x",f:"1+x",test:"pass"},
  answer:{m:1,line:"x+1",f:ctx.size==="phone"?"e^x":"exp(x)",test:"different"}}]),
  {mistake:{g:"2e^x",s:2,dir:"rise"},answer:{g:"-2/exp(-x)",s:-2,dir:"fall"}});
