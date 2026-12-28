import { worksheet } from "../../tools/math/worksheet.js";

export default options=>worksheet(options,[
  {"answer":{"joint":"d","back":"c"},"mistake":{"joint":"b","back":"d"}},
  {"answer":{"joint":"d","length":2},"mistake":{"joint":"b","length":4}},
  {"answer":{"joint":"c","opposite":"e"},"mistake":{"joint":"d","opposite":"c"}},
  {"answer":{"error":"hole","repair":"down"},"mistake":{"error":"fit","repair":"end"}}
]);
