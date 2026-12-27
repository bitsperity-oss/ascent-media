import { worksheet } from "../../tools/math/worksheet.js";
import { nextCase } from "../../tools/math/next-case.js";
export default nextCase(ctx=>worksheet(ctx,[{
  mistake:{op:"plus",set:"point"},answer:{op:"minus",set:"line"}},{mistake:{path:ctx.size==="phone"?"4 | 0 | 5":"4-t|t|5+t"},
  answer:{path:ctx.size==="phone"?"(t | 4-t | 1+t)":"(2+2t | 2−2t | 3+2t)"}
}]),{mistake:{k:1,right:5,set:"line"},answer:{k:2,right:9,set:"empty"}});
