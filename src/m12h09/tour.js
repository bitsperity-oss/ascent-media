import { worksheet } from "../../tools/math/worksheet.js";
export default context=>worksheet(context,[
  {
    "mistake": {
      "n": "1|1|1",
      "m": "1|-1|2",
      "case": "single"
    },
    "answer": {
      "n": "1|1|1",
      "m": "1|-1|0",
      "case": "line"
    }
  },
  {
    "mistake": {
      "line": "s+2|s|2+2s",
      "t": 2,
      "P": "1|1|4"
    },
    "answer": {
      "line": "3-s|1-s|2s",
      "t": 1,
      "P": "1|1|2"
    }
  },
  {
    "mistake": {
      "cross": "-1|-1|2",
      "check": 2,
      "why": "later"
    },
    "answer": {
      "cross": "1|1|-2",
      "check": 0,
      "why": "no"
    }
  },
  {
    "mistake": {
      "low": 0,
      "high": 2,
      "length": 6
    },
    "answer": {
      "low": 0,
      "high": 1,
      "length": "sqrt(6)"
    }
  }
]);
