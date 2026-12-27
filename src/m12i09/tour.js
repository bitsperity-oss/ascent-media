import { worksheet } from "../../tools/math/worksheet.js";
export default context=>worksheet(context,[
  {
    "mistake": {
      "u": "1|0|0",
      "v": "0|1|3",
      "case": "point"
    },
    "answer": {
      "u": "1|0|0",
      "v": "0|1|0",
      "case": "skew"
    }
  },
  {
    "mistake": {
      "P": "1|0|0",
      "Q": "0|1|3",
      "line": "1|0|r",
      "d": 9
    },
    "answer": {
      "P": "0|0|0",
      "Q": "0|0|3",
      "line": "0|0|3-2r",
      "d": 3
    }
  },
  {
    "mistake": {
      "a": -1,
      "b": 1,
      "c": 3,
      "why": "cancel"
    },
    "answer": {
      "a": 1,
      "b": 1,
      "c": 9,
      "why": "square"
    }
  },
  {
    "mistake": {
      "G": "0|0|0",
      "H": "0|0|3",
      "dg": "√3",
      "dh": "√6",
      "near": "h"
    },
    "answer": {
      "G": "1|0|0",
      "H": "0|1|3",
      "dg": "√2",
      "dh": "sqrt(5)",
      "near": "g"
    }
  }
]);
