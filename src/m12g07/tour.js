import { worksheet } from "../../tools/math/worksheet.js";
export default context=>worksheet(context,[
  {
    "mistake": {
      "u": "3|0|3",
      "v": "0|4|2",
      "dot": 6,
      "test": "position"
    },
    "answer": {
      "u": "3|0|1",
      "v": "0|4|0",
      "dot": 0,
      "test": "yes"
    }
  },
  {
    "mistake": {
      "n": "4|0|-12",
      "square": 160,
      "measure": "triangle"
    },
    "answer": {
      "n": "-4|0|12",
      "square": 160,
      "measure": "full"
    }
  },
  {
    "mistake": {
      "area": "sqrt(160)/2",
      "check": "flat"
    },
    "answer": {
      "area": "2sqrt(10)",
      "check": "legs"
    }
  },
  {
    "mistake": {
      "shadow": 12,
      "missing": "-0,32",
      "amount": "yes"
    },
    "answer": {
      "shadow": 6,
      "missing": "0,32",
      "amount": "no"
    }
  }
]);
