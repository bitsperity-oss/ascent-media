import { worksheet } from "../../tools/math/worksheet.js";

export default options=>worksheet(options,[
  {"answer":{"op":"one","value":-3,"end":7},"mistake":{"op":"both","value":3,"end":1}},
  {"answer":{"scope":"all","inside":1,"back":-1},"mistake":{"scope":"four","inside":-1,"back":-7}},
  {"answer":{"in":-1,"out":1,"test":"sign"},"mistake":{"in":1,"out":-1,"test":"count"}}
]);
