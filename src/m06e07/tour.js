import { worksheet } from "../../tools/math/worksheet.js";

export default options=>worksheet(options,[
  {"answer":{"size":"three","first":125,"second":40},"mistake":{"size":"less","first":125,"second":4}},
  {"answer":{"ways":["cent","tenth","half"],"reason":"unit"},"mistake":{"ways":["cent","add","one"],"reason":"difference"}},
  {"answer":{"rest":5,"exact":"3,125","portion":"1/8"},"mistake":{"rest":5,"exact":"3,05","portion":"1/20"}},
  {"answer":{"answer":"smaller","fixed":"12,5"},"mistake":{"answer":"same","fixed":"1,25"}}
]);
