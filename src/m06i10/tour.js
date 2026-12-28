import { worksheet } from "../../tools/math/worksheet.js";
import { nextCase } from "../../tools/math/next-case.js";

export default nextCase(ctx=>worksheet(ctx,[
  {"answer":{"straight":14,"arc":"pi*2","all":"20,28"},"mistake":{"straight":18,"arc":"4pi","all":"30,57"}}
]),{"answer":{"straight":20,"arc":"3π","all":"29,42"},"mistake":{"straight":26,"arc":"6π","all":"44,85"}});
