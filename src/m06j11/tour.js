import { worksheet } from "../../tools/math/worksheet.js";
import { nextCase } from "../../tools/math/next-case.js";

export default nextCase(ctx=>worksheet(ctx,[
  {"answer":{"layer":300,"capacity":3,"height":5},"mistake":{"layer":3000,"capacity":3000,"height":"1,5"}}
]),{"answer":{"layer":250,"capacity":4,"height":6},"mistake":{"layer":250,"capacity":"0,4","height":8}});
