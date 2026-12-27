import { worksheet } from "../../tools/math/worksheet.js";
export default context=>worksheet(context,[
  {
    "mistake": {
      "rest": -2,
      "one": "-x²-3x+2",
      "two": "-4x+2",
      "q": "x²-x-2"
    },
    "answer": {
      "rest": 0,
      "one": "x²-3x+2",
      "two": "-2(x-1)",
      "q": "x^2+x-2"
    }
  },
  {
    "mistake": {
      "short": "x^2+x-2",
      "long": "(x-1)(x^2+x-2)",
      "roots": "2;-1"
    },
    "answer": {
      "short": "(x-1)(x+2)",
      "long": "(x+2)(x-1)^2",
      "roots": "{1; -2}"
    }
  },
  {
    "mistake": {
      "left": 2,
      "right": 1,
      "why": "three"
    },
    "answer": {
      "left": 1,
      "right": 2,
      "why": "two"
    }
  }
]);
