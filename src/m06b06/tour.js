import { worksheet } from "../../tools/math/worksheet.js";

export default options=>worksheet(options,[
  {"answer":{"fine":"10/15"},"mistake":{"fine":"2/3"}},
  {"answer":{"short":"3/4"},"mistake":{"short":"9/12"}},
  {"answer":{"full":"2","rest":"3/4"},"mistake":{"full":"3","rest":"2/4"}},
  {"answer":{"all":"17/5"},"mistake":{"all":"5/5"}},
  {"answer":{"seeds":18},"mistake":{"seeds":6}},
  {"answer":{"total":18},"mistake":{"total":8}}
]);
