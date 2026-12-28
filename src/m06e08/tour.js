import { worksheet } from "../../tools/math/worksheet.js";

export default options=>worksheet(options,[
  {"answer":{"six":450,"thirty":2250,"price":"2,70"},"mistake":{"six":450,"thirty":225,"price":"27,00"}},
  {"answer":{"mass":"0,15","packs":8,"piece":"0,55"},"mistake":{"mass":"1,50","packs":80,"piece":"0,055"}},
  {"answer":{"subtotal":"7,10","bill":"8,95"},"mistake":{"subtotal":"6,11","bill":"7,96"}},
  {"answer":{"cent":105,"back":"1,05"},"mistake":{"cent":15,"back":"1,5"}},
  {"answer":{"bound":"half","fresh":"1,68","ratio":10},"mistake":{"bound":"large","fresh":"16,80","ratio":100}}
]);
