import { worksheet } from "../../tools/math/worksheet.js";
import { nextCase } from "../../tools/math/next-case.js";

export default nextCase(ctx=>worksheet(ctx,[{
  mistake:{V:"4-t",t:0,high:5,loss:4,end:1,why:"rate"},
  answer:{V:"13-(t-4)^2/2",t:4,high:13,loss:2,end:11,why:"sign"}
}]),{mistake:{V:"8+t²/2-2t",low:6,max:8,when:0,why:"last"},
  answer:{V:"6+(t-2)^2/2",low:6,max:"21/2",when:5,why:"ends"}});
