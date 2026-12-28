import { worksheet } from "../../tools/math/worksheet.js";

export default options=>worksheet(options,[
  {"answer":{"gap":2,"area":36},"mistake":{"gap":3,"area":40}},
  {"answer":{"move":"c","length":30},"mistake":{"move":"a","length":32}},
  {"answer":{"min":26,"max":32},"mistake":{"min":24,"max":30}},
  {"answer":{"exact":"24+2*pi","area":"30,28"},"mistake":{"exact":"24+4π","area":"36,57"}},
  {"answer":{"straight":10,"all":"28,85"},"mistake":{"straight":22,"all":"28,84"}}
]);
