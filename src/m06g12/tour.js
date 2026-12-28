import { worksheet } from "../../tools/math/worksheet.js";

export default options=>worksheet(options,[
  {"answer":{"long":8,"short":3},"mistake":{"long":800,"short":300}},
  {"answer":{"space":250,"gaps":5,"lines":6},"mistake":{"space":275,"gaps":6,"lines":5}},
  {"answer":{"total":48,"stock":96,"extra":24,"bag":120},"mistake":{"total":24,"stock":48,"extra":25,"bag":73}},
  {"answer":{"work":12,"clock":20,"reason":"Die Einweisung dauert immer 8 Minuten. Nur die gleichmäßig teilbare Saatzeit halbiert sich bei gleichem Tempo. 32 Minuten zu zweit werden zu 20 Minuten zu viert, also nicht 16 Minuten."},"self":true}
]);
