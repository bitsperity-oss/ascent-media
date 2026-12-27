import { worksheet } from "../../tools/math/worksheet.js";
export default context=>worksheet(context,[
  {
    "mistake": {
      "kind": "certain",
      "mean": 40,
      "unknown": "all"
    },
    "answer": {
      "kind": "predict",
      "mean": "50*0,8",
      "unknown": "x"
    }
  },
  {
    "mistake": {
      "kind": "predict",
      "h": 80,
      "unknown": "exact"
    },
    "answer": {
      "kind": "estimate",
      "h": "40/50",
      "unknown": "fix"
    }
  },
  {
    "answer": {
      "reply": "Bei A sind für die nächsten 50 im Mittel 40 zu erwarten, zufällige Abweichungen sind möglich. Bei B schätzen wir die unbekannte Chance aus 40 von 50 auf 0,8, auch andere Chancen sind mit genau diesem Ergebnis vereinbar."
    },
    "self": true
  }
]);
