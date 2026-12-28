import { worksheet } from "../../tools/math/worksheet.js";
import { nextCase } from "../../tools/math/next-case.js";

export default nextCase(ctx=>worksheet(ctx,[
  {"answer":{"more":"b","pA":75,"pB":70,"rate":"a"},"mistake":{"more":"b","pA":18,"pB":28,"rate":"b"}}
]),{"answer":{"more":"a","pA":"62,5","pB":75,"rate":"b"},"mistake":{"more":"a","pA":63,"pB":75,"rate":"a"}});
