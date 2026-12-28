import { worksheet } from "../../tools/math/worksheet.js";
import { nextCase } from "../../tools/math/next-case.js";

export default nextCase(ctx=>worksheet(ctx,[
  {"answer":{"whole":30,"cut":12},"mistake":{"whole":18,"cut":6}}
]),{"answer":{"whole":35,"cut":15},"mistake":{"whole":30,"cut":10}});
