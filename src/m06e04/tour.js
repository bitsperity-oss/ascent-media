import { worksheet } from "../../tools/math/worksheet.js";

export default options=>worksheet(options,[
  {"answer":{"asDecimal":"0,350","asFraction":"3/50"},"mistake":{"asDecimal":"7/20","asFraction":"6/100"}},
  {"answer":{"digit":1,"recur":"six","why":"rest"},"mistake":{"digit":6,"recur":"both","why":"same"}},
  {"answer":{"middle":"b","zeros":"0,700"},"mistake":{"middle":"a","zeros":"0,7"}},
  {"answer":{"gap":options.size==="phone"?"0.701":"0,707"},"mistake":{"gap":"0,710"}}
]);
