import { worksheet } from "../../tools/math/worksheet.js";

export default options=>worksheet(options,[
  {"answer":{"copy":"b","missing":"y"},"mistake":{"copy":"c","missing":"x"}},
  {"answer":{"five":2,"heads":12},"mistake":{"five":0,"heads":10}},
  {"answer":{"f0":1,"f1":0,"f2":3,"f3":2},"mistake":{"f0":0,"f1":1,"f2":2,"f3":3}},
  {"answer":{"plots":6,"count":12},"mistake":{"plots":12,"count":6}},
  {"answer":{"why":"c"},"mistake":{"why":"a"}}
]);
