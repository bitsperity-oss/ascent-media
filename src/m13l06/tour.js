import { worksheet } from "../../tools/math/worksheet.js";
import { nextCase } from "../../tools/math/next-case.js";

export default nextCase(ctx=>worksheet(ctx,[
  {mistake:{in:6,out:2,lost:0,end:11,audit:"ok"},answer:{in:"4*4/2",out:"2*2/2",lost:"5+8-12",end:"5+8-1-2",audit:"limit"}}
]),{mistake:{net:0,peak:9,lost:0,end:9,why:"never"},answer:{net:"9/2-9/2",peak:"27/2",lost:"3/2",end:"12-4,5",why:"loss"}});
