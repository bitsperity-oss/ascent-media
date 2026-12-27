import { worksheet } from "../../tools/math/worksheet.js";
import { nextCase } from "../../tools/math/next-case.js";

export default nextCase(ctx=>worksheet(ctx,[
  {mistake:{width:"1/10",error:"1/1024",when:"always"},answer:{width:"1/2^10",error:"1/2048",when:"sign"}}
]),{mistake:{side:"left",n:9,prev:"9/512"},answer:{side:"right",n:8,prev:"9/2^8"}});
