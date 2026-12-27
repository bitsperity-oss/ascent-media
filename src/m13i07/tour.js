import { worksheet } from "../../tools/math/worksheet.js";
export default context=>worksheet(context,[
  {
    "mistake": {
      "tip": "2|1",
      "rule": "u",
      "both": "off"
    },
    "answer": {
      "tip": "(4|8)",
      "rule": "u+u",
      "both": "onto"
    }
  },
  {
    "mistake": {
      "path": "1|1",
      "why": "two"
    },
    "answer": {
      "path": "1-4t | 1+2t",
      "why": "free"
    }
  },
  {
    "mistake": {
      "left": "2",
      "right": "1",
      "possible": "same"
    },
    "answer": {
      "left": 0,
      "right": -1,
      "possible": "none"
    }
  },
  {
    "mistake": {
      "reach": "1|2",
      "det": 1,
      "advice": "Ein Punkt reicht."
    },
    "answer": {
      "reach": "1|1",
      "det": -1,
      "advice": "R(1,1) = (3,5). Wegen det R = −1 bilden die Spalten eine Basis. Jedes Ziel ist eindeutig erreichbar. Die Fläche bleibt erhalten und der Farn erscheint mit umgekehrter Orientierung, möglicherweise verzerrt."
    },
    "self": true
  }
]);
