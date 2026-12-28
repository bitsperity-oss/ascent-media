import { worksheet } from "../../tools/math/worksheet.js";

export default options=>worksheet(options,[
  {"answer":{"both":6,"value":"10/3"},"mistake":{"both":3,"value":"60/18"}},
  {"answer":{"mixed":"3/2","product":"2/3"},"mistake":{"mixed":"1/2","product":"4/18"}},
  {"answer":{"which":"right","quotient":"3/8"},"mistake":{"which":"both","quotient":"8/3"}},
  {"answer":{"sum":"11/6","why":"all"},"mistake":{"sum":"6/1","why":"never"}},
  {"answer":{"step":2,"last":"6/7","check":"5/4"},"mistake":{"step":"25/32","last":"7/6","check":"15/28"}}
]);
