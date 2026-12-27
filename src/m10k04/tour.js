import { worksheet } from "../../tools/math/worksheet.js";
export default context=>worksheet(context,[
  {
    "mistake": {
      "change": 12,
      "length": 0,
      "velocity": 1.5,
      "speed": 0
    },
    "answer": {
      "change": 0,
      "length": 12,
      "velocity": "0/8",
      "speed": "12/8"
    }
  },
  {
    "mistake": {
      "newV": 0,
      "newS": 1.5,
      "why": "same"
    },
    "answer": {
      "newV": 0,
      "newS": 2,
      "why": "fixed"
    }
  }
]);
