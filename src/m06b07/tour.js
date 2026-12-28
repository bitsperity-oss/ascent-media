import { worksheet } from "../../tools/math/worksheet.js";

export default options=>worksheet(options,[
  {"answer":{"which":"a","test":"double"},"mistake":{"which":"b","test":"more"}},
  {"answer":{"gap":"two"},"mistake":{"gap":"all"}},
  {"answer":{"claim":"yes","why":"n"},"mistake":{"claim":"no","why":"d"}},
  {"answer":{"middle":"b"},"mistake":{"middle":"a"}}
]);
