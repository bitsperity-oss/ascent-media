import { worksheet } from "../../tools/math/worksheet.js";
export default context=>worksheet(context,[
  {
    "mistake": {
      "line": "x/4",
      "near": 2,
      "far": 3
    },
    "answer": {
      "line": "(4+x)/4",
      "near": "2,025",
      "far": "13/4"
    }
  },
  {
    "mistake": {
      "root": "2,025",
      "small": 0,
      "large": "0,25"
    },
    "answer": {
      "root": "sqrt(4,1)",
      "small": "0,00015",
      "large": "1/4"
    }
  },
  {
    "mistake": {
      "difference": "u²-4",
      "sign": "cross"
    },
    "answer": {
      "difference": "(u-2)^2",
      "sign": "square"
    }
  },
  {
    "mistake": {
      "mm": "0,00015",
      "cm": 0.25,
      "permit": "both"
    },
    "answer": {
      "mm": "0,15",
      "cm": 250,
      "permit": "only"
    }
  }
]);
