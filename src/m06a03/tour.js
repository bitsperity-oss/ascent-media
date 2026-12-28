import { worksheet } from "../../tools/math/worksheet.js";

export default options=>worksheet(options,[
  {"answer":{"box":4},"mistake":{"box":5}},
  {"answer":{"all":"5*5+1"},"mistake":{"all":25}},
  {"answer":{"label":"112"},"mistake":{"label":"105"}},
  {"answer":{"why":"two"},"mistake":{"why":"one"}},
  {"answer":{"many":"1 002 000 000 040"},"mistake":{"many":"1002000040"}}
]);
