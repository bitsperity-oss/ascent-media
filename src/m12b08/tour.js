import { worksheet } from "../../tools/math/worksheet.js";
import { nextCase } from "../../tools/math/next-case.js";
export default nextCase(ctx=>worksheet(ctx,[{mistake:{d:"exp(-x)",value:1,test:"stop"},
  answer:{d:"exp(-x)-x*exp(-x)",value:0,test:"cancel"}}]),
  {mistake:{second:"-x*exp(-2x)",at:0,flat:0},
    answer:{second:"(1-2(x+1))*e^(-2x)",at:-1,flat:"−0,5"}});
