import { worksheet } from "../../tools/math/worksheet.js";

export default options=>worksheet(options,[
  {"answer":{"guess":"above","why":"half"},"mistake":{"guess":"same","why":"join"}},
  {"answer":{"half":3,"third":2,"sum":"5/6"},"mistake":{"half":2,"third":3,"sum":"2/5"}},
  {"answer":{"actual":"1/2","reason":"again"},"mistake":{"actual":"2/4","reason":"half"}}
]);
