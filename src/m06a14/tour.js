import { worksheet } from "../../tools/math/worksheet.js";
import { nextCase } from "../../tools/math/next-case.js";

export default nextCase(ctx=>worksheet(ctx,[
  {"answer":{"sizes":["six","nine"],"packs":21},"mistake":{"sizes":["five","six"],"packs":14}}
]),{"answer":{"sizes":["five","six"],"packs":30},"mistake":{"sizes":["nine"],"packs":25}});
