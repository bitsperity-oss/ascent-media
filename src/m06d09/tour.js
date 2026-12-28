import { worksheet } from "../../tools/math/worksheet.js";
import { nextCase } from "../../tools/math/next-case.js";

export default nextCase(ctx=>worksheet(ctx,[
  {"answer":{"full":3,"litres":"1/12","cup":"1/3"},"mistake":{"full":4,"litres":"1/3","cup":"1/12"}}
]),{"answer":{"full":2,"litres":"2/10","cup":"2/3"},"mistake":{"full":3,"litres":"2/3","cup":"1/5"}});
