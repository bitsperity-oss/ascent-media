import { worksheet } from "../../tools/math/worksheet.js";
import { nextCase } from "../../tools/math/next-case.js";
export default nextCase(ctx=>worksheet(ctx,[{
  mistake:{n:100,rule:"weak",tail:"single"},answer:{n:101,rule:"strict",tail:"comparison"}
}]),{mistake:{first:12,before:"-1/5",why:"turn"},answer:{first:13,before:"0,20",why:"shrink"}});
