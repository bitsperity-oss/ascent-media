import { worksheet } from "../../tools/math/worksheet.js";
import { nextCase } from "../../tools/math/next-case.js";
export default nextCase(ctx=>worksheet(ctx,[{
  mistake:{term:"x-1",limit:0,at:"zero"},answer:{term:"1+x",limit:2,at:"fill"}
}]),{mistake:{rule:"x-2",value:-4,change:"none"},answer:{rule:"-(x-2)",value:4,change:"four"}});
