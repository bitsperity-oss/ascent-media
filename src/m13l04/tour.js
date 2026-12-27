import { worksheet } from "../../tools/math/worksheet.js";
export default context=>worksheet(context,[
  {
    "mistake": {
      "w": "4t-t²/2",
      "max": 11,
      "when": "end"
    },
    "answer": {
      "w": "13-(t-4)^2/2",
      "max": 13,
      "when": "same"
    }
  },
  {
    "mistake": {
      "c": 14,
      "s": "2,59",
      "t": "4-√2"
    },
    "answer": {
      "c": "16-14",
      "s": "(8-√8)/2",
      "t": "4+sqrt(2)"
    }
  },
  {
    "mistake": {
      "q": "-√2",
      "first": "no"
    },
    "answer": {
      "q": "sqrt(8)/2",
      "first": "sign"
    }
  },
  {
    "mistake": {
      "out": 0,
      "actual": 12
    },
    "answer": {
      "out": "2/2",
      "actual": "12-1"
    }
  }
]);
