import { worksheet } from "../../tools/math/worksheet.js";
import { nextCase } from "../../tools/math/next-case.js";

export default nextCase(ctx=>worksheet(ctx,[
  {"answer":{"per":15,"required":180,"fits":"no","full":11,"gap":15},"mistake":{"per":8,"required":96,"fits":"yes","full":12,"gap":0}}
]),{"answer":{"per":12,"required":156,"fits":"yes","full":13,"gap":2},"mistake":{"per":12,"required":156,"fits":"yes","full":14,"gap":10}});
