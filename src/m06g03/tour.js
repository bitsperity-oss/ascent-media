import { worksheet } from "../../tools/math/worksheet.js";

export default options=>worksheet(options,[
  {"answer":{"two":4,"four":8},"mistake":{"two":2,"four":4}},
  {"answer":{"day":3,"height":6},"mistake":{"day":6,"height":3}},
  {"answer":{"a":10,"b":8,"fits":"both"},"mistake":{"a":8,"b":10,"fits":"just"}},
  {"answer":{"middle":5,"certain":"model"},"mistake":{"middle":6,"certain":"fact"}}
]);
