import { worksheet } from "../../tools/math/worksheet.js";
import { nextCase } from "../../tools/math/next-case.js";

export default nextCase(ctx=>worksheet(ctx,[
  {mistake:{t:4,n:5,rule:"round"},answer:{t:"ln(2)/ln(1,2)",n:4,rule:"ceiling"}}
]),{mistake:{t:"4,27",n:4,rule:"round"},answer:{t:"4,27",n:5,rule:"ceiling"}});
