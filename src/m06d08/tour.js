import { worksheet } from "../../tools/math/worksheet.js";

export default options=>worksheet(options,[
  {"answer":{"which":"crop","next":8,"rest":10},"mistake":{"which":"left","next":6,"rest":12}},
  {"answer":{"base":18,"which":"part","share":"1/4"},"mistake":{"base":24,"which":"add","share":"1/3"}},
  {"answer":{"today":8,"tomorrow":4,"rest":12,"reason":"factors"},"mistake":{"today":6,"tomorrow":6,"rest":12,"reason":"same"}}
]);
