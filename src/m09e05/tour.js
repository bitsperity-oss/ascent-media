import { worksheet } from "../../tools/math/worksheet.js";
export default context=>worksheet(context,[
  {
    "mistake": {
      "form": "x²+x-6",
      "p": -1,
      "q": 6
    },
    "answer": {
      "form": "(x-2)(x+3)",
      "p": 1,
      "q": -6
    }
  },
  {
    "mistake": {
      "roots": "3;-2",
      "D": -23,
      "minus": 2,
      "plus": -3
    },
    "answer": {
      "roots": "2;−3",
      "D": "1-4*(-6)",
      "minus": "(-1-5)/2",
      "plus": 2
    }
  },
  {
    "mistake": {
      "sum": -2,
      "product": -12,
      "normal": "none"
    },
    "answer": {
      "sum": -1,
      "product": -6,
      "normal": "divide"
    }
  }
]);
