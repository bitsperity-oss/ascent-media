import { worksheet } from "../../tools/math/worksheet.js";

export default options=>worksheet(options,[
  {"answer":{"pairs":["a","b","d"]},"mistake":{"pairs":["a","b","c"]}},
  {"answer":{"prime":"tested","one":"single"},"mistake":{"prime":"odd","one":"prime"}},
  {"answer":{"factor":"5 · 2² · 3"},"mistake":{"factor":"6 · 10"}},
  {"answer":{"n":49,"d":7,"why":"49 ist ungerade und hat Quersumme 13. Sie ist nicht durch 3 teilbar. Das Quadrat 7 mal 7 zeigt, dass sie trotzdem keine Primzahl ist."},"mistake":{"n":13,"d":1,"why":"Dreizehn ist ungerade."},"self":true}
]);
