import { worksheet } from "../../tools/math/worksheet.js";
export default context=>worksheet(context,[
  {
    "mistake": {
      "lower": "7,84",
      "all": 61,
      "extra": 45
    },
    "answer": {
      "lower": "7,84^2",
      "all": 62,
      "extra": 46
    }
  },
  {
    "mistake": {
      "before": "0,50",
      "at": "0,50",
      "why": "same"
    },
    "answer": {
      "before": "3,92/sqrt(61)",
      "at": "0,4978",
      "why": "few"
    }
  },
  {
    "mistake": {
      "all": 106,
      "lack": 0,
      "copy": "Dann reicht eine Kopie."
    },
    "answer": {
      "all": 107,
      "lack": 1,
      "copy": "106 ist unter 106,172416. Eine Kopie bringt dieselbe zufällige Abweichung und ist abhängig. Ich würde ein weiteres Zeitfenster buchen und eine unabhängige Messung unter denselben Bedingungen machen."
    },
    "self": true
  }
]);
