import { worksheet } from "../../tools/math/worksheet.js";

export default options=>worksheet(options,[
  {"answer":{"estimate":5000,"decide":"measure"},"mistake":{"estimate":5000,"decide":"sure"}},
  {"answer":{"grams":5040,"excess":40},"mistake":{"grams":5040,"excess":400}},
  {"answer":{"aboard":20,"trips":2},"mistake":{"aboard":21,"trips":1}},
  {"answer":{"minutes":21,"verdict":"late","why":"20 Pakete gehen hin. Die Fähre fährt leer zurück und bringt das letzte Paket. Nach 3 · 7 Minuten ist es 15:36 Uhr, also eine Minute zu spät."},"mistake":{"minutes":14,"verdict":"early","why":"Zweimal sieben reicht."},"self":true}
]);
