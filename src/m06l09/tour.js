import { worksheet } from "../../tools/math/worksheet.js";

export default options=>worksheet(options,[
  {"answer":{"income":6,"space":2},"mistake":{"income":3,"space":6}},
  {"answer":{"spill":4,"end":4,"missing":1},"mistake":{"spill":2,"end":6,"missing":0}},
  {"answer":{"spill":2,"end":6,"rest":1},"mistake":{"spill":4,"end":4,"rest":0}},
  {"answer":{"choice":"early","why":"space"},"mistake":{"choice":"same","why":"amount"}},
  {"answer":{"gain":2,"short":1,"note":"Morgens gießen lässt bei 3 mm mehr Platz. 6 l bleiben am Abend statt 4 l. Es ist aber nur 1 mm gefallen. Aus 2 l Rest und 2 l Zulauf sind 4 l da. Bitte bringe für die 5 l am Freitag noch 1 l mit."},"self":true}
]);
