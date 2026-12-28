import { worksheet } from "../../tools/math/worksheet.js";

export default options=>worksheet(options,[
  {"answer":{"today":8,"next":12,"used":"20/24"},"mistake":{"today":8,"next":8,"used":"2/3"}},
  {"answer":{"start":16,"next":8,"used":"2/3"},"mistake":{"start":16,"next":12,"used":"5/6"}},
  {"answer":{"diff":4,"plan":"only","instruction":"Nimm morgen 8 Bohnen, also die Hälfte der verbliebenen 16. Dann bleiben 8 für Freitag."},"self":true}
]);
