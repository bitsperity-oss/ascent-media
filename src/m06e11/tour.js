import { worksheet } from "../../tools/math/worksheet.js";

export default options=>worksheet(options,[
  {"answer":{"start":745,"end":755,"edge":"left"},"mistake":{"start":740,"end":760,"edge":"both"}},
  {"answer":{"lower":750,"upper":850,"allowed":["a","b"]},"mistake":{"lower":700,"upper":900,"allowed":["b","c"]}},
  {"answer":{"common":options.size==="phone"?"750":"752,5","top":755,"why":"can"},"mistake":{"common":755,"top":850,"why":"sure"}},
  {"answer":{"decision":"no","argument":"740 g auf Zehner gerundet verlangt weniger als 745 g. Für 800 g auf Hunderter gerundet brauche ich mindestens 750 g. Das geht nicht gleichzeitig."},"self":true}
]);
