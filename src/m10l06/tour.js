import { worksheet } from "../../tools/math/worksheet.js";
export default context=>worksheet(context,[
  {
    "mistake": {
      "first": 4,
      "second": 3,
      "q": "15/12",
      "k": "3/4"
    },
    "answer": {
      "first": 4,
      "second": 3,
      "q": "3/4",
      "k": "1/4"
    }
  },
  {
    "mistake": {
      "gap": 4,
      "limit": 12,
      "rule": "x+4"
    },
    "answer": {
      "gap": 16,
      "limit": 24,
      "rule": "0,75x+6"
    }
  },
  {
    "mistake": {
      "increment": 3,
      "prediction": 18,
      "gapTerm": "16*(1/4)^t"
    },
    "answer": {
      "increment": "9/4",
      "prediction": "69/4",
      "gapTerm": "R(t)=16*(3/4)^t"
    }
  },
  {
    "mistake": {
      "reject": "l",
      "plan": "Morgen messen."
    },
    "answer": {
      "reject": "h",
      "plan": "Vorab 17,25 cm². Aufnahme einen Tag später unter gleichen Bedingungen, gleichem Winkel und Maßstab. Wenn 17,25 außerhalb des Intervalls liegt, Messung prüfen, Regel anpassen und eine weitere Kontrollaufnahme planen."
    },
    "self": true
  }
]);
