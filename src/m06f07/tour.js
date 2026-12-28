import { worksheet } from "../../tools/math/worksheet.js";

export default options=>worksheet(options,[
  {"answer":{"sign":"neg","sum":"−0,25"},"mistake":{"sign":"pos","sum":"0,25"}},
  {"answer":{"sign":"pos","diff":"1/5"},"mistake":{"sign":"neg","diff":-1}},
  {"answer":{"sign":"pos","product":1},"mistake":{"sign":"neg","product":-1}},
  {"answer":{"sign":"neg","ratio":"-1,5","test":"b"},"mistake":{"sign":"pos","ratio":"3/2","test":"c"}},
  {"answer":{"a":0,"b":"none","c":"all"},"mistake":{"a":2,"b":"one","c":"none"}}
]);
