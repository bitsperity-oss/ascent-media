import { nextCase } from "../../tools/math/next-case.js";
import { worksheet } from "../../tools/math/worksheet.js";
export default nextCase(ctx=>worksheet(ctx,[{mistake:{wide:9,thin:"0,41",claim:"fit"},answer:{wide:5,thin:"(2,1^2-4)/0,1",claim:"no"}}]),
  {mistake:{before:"3,8",after:"4,2",fast:"left"},answer:{before:"-3,8",after:"-4,2",fast:"right"}});
