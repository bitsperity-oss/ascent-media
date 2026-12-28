import { worksheet } from "../../tools/math/worksheet.js";
import { nextCase } from "../../tools/math/next-case.js";

export default nextCase(ctx=>worksheet(ctx,[
  {"answer":{"area":"0,4","total":2,"net":"1,5","answer":"just"},"mistake":{"area":4,"total":20,"net":"0,5","answer":"little"}}
]),{"answer":{"area":"0,3","total":3,"net":"2,4","answer":"little"},"mistake":{"area":"0,03","total":"0,3","net":"0,06","answer":"just"}});
