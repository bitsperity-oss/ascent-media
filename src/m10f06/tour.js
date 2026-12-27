import { worksheet } from "../../tools/math/worksheet.js";
import { nextCase } from "../../tools/math/next-case.js";
export default nextCase(ctx=>worksheet(ctx,[
 {mistake:{d0:3,d1:"4,5",d2:9,d3:12,fixed:6,why:"fix"},
  answer:{d0:6,d1:9,d2:"21/2",d3:"11,25",fixed:12,why:"gap"}}
]),{mistake:{first:18,second:24,limit:30,case:"away"},answer:{first:12,second:9,limit:10,case:"alternate"}});
