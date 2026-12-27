import { nextCase } from "../../tools/math/next-case.js";
import { worksheet } from "../../tools/math/worksheet.js";
export default nextCase(ctx=>worksheet(ctx,[{mistake:{place:"1|0|0",a:1,b:1,when:"yes"},answer:{place:"1|0|0",a:1,b:2,when:"none"}}]),
  {mistake:{c:2,d:4,cross:"4|1|0",verdict:"no"},answer:{c:2,d:2,cross:"4|1|1",verdict:"meet"}});
