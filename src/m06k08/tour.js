import { worksheet } from "../../tools/math/worksheet.js";

export default options=>worksheet(options,[
  {"answer":{"m0":12,"m1":14},"mistake":{"m0":48,"m1":56}},
  {"answer":{"d0":"11,5","d1":"14,5"},"mistake":{"d0":12,"d1":14}},
  {"answer":{"a":2,"b":4,"factor":2},"mistake":{"a":12,"b":14,"factor":"14/12"}},
  {"answer":{"start":"a","gap":2,"caption":"Auf vier Wegen je Woche brauchte Sam durchschnittlich zuerst 12 und dann 14 Minuten. Das sind zwei Minuten mehr. Doppelt wären 24 Minuten. Im ursprünglichen Bild fehlten bei beiden Balken die ersten zehn Minuten."},"self":true}
]);
