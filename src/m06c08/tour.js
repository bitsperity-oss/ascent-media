import { worksheet } from "../../tools/math/worksheet.js";
import { nextCase } from "../../tools/math/next-case.js";

export default nextCase(ctx=>worksheet(ctx,[
  {"answer":{"length":"11/24","fits":"no"},"mistake":{"length":"13/24","fits":"more"}}
]),{"answer":{"length":"11/20","fits":"more"},"mistake":{"length":"11/24","fits":"no"}});
