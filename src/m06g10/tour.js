import { worksheet } from "../../tools/math/worksheet.js";

export default options=>worksheet(options,[
  {"answer":{"base":80,"value":20},"mistake":{"base":25,"value":55}},
  {"answer":{"tenth":6,"rate":30},"mistake":{"tenth":10,"rate":18}},
  {"answer":{"ten":8,"all":80},"mistake":{"ten":"2,4","all":24}},
  {"answer":{"save":16,"pay":64},"mistake":{"save":20,"pay":60}},
  {"answer":{"now":"sale","new":"76,80","back":25},"mistake":{"now":"old","new":80,"back":20}}
]);
