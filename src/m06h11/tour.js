import { worksheet } from "../../tools/math/worksheet.js";
import { nextCase } from "../../tools/math/next-case.js";

export default nextCase(ctx=>worksheet(ctx,[
  {"answer":{"mid":"(−4 | −3)","end":"4 | 3","axis":"y"},"mistake":{"mid":"4 | 3","end":"−4 | −3","axis":"x"}}
]),{"answer":{"mid":"−3 | −4","end":"3 | 4","axis":"x"},"mistake":{"mid":"3 | 4","end":"−3 | −4","axis":"y"}});
