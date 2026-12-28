import { worksheet } from "../../tools/math/worksheet.js";

export default options=>worksheet(options,[
  {"answer":{"a":3,"b":10,"sum":"13/12"},"mistake":{"a":1,"b":5,"sum":"6/10"}},
  {"answer":{"unit":30,"left":"8/15"},"mistake":{"unit":60,"left":"16/30"}},
  {"answer":{"gap":"11/24"},"mistake":{"gap":"31/24"}},
  {"answer":{"op":"add","before":"23/20"},"mistake":{"op":"sub","before":"7/20"}},
  {"answer":{"first":"3/2","second":"3/6","answer":1},"mistake":{"first":"3/2","second":"1/6","answer":"4/3"}}
]);
