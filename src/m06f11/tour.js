import { worksheet } from "../../tools/math/worksheet.js";

export default options=>worksheet(options,[
  {"answer":{"gap":4,"lower":"b"},"mistake":{"gap":0,"lower":"a"}},
  {"answer":{"noon":"7,5","rise":"11/2"},"mistake":{"noon":"-0,5","rise":"1,5"}},
  {"answer":{"evening":-5,"fall":"−8,5","same":"cancel"},"mistake":{"evening":3,"fall":"8,5","same":"zero"}},
  {"answer":{"lift":-3,"reason":"Das Wasser bleibt gleich. Die Null wandert zwei Zentimeter hoch, der Vergleich ergäbe fälschlich −10,5 cm statt −8,5 cm. Auf der alten Skala zähle ich zum neuen Stand zwei dazu."},"self":true}
]);
