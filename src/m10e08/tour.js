import { worksheet } from "../../tools/math/worksheet.js";
export default context=>worksheet(context,[
  {
    "mistake": {
      "min": 0,
      "valid": 4,
      "other": 0
    },
    "answer": {
      "min": 1,
      "valid": 0,
      "other": 4
    }
  },
  {
    "mistake": {
      "d": "c",
      "rule": "2+√(y-1)",
      "why": "b"
    },
    "answer": {
      "d": "b",
      "rule": "(4-sqrt(4y-4))/2",
      "why": "a"
    }
  },
  {
    "mistake": {
      "abs": "a",
      "reverse": "no",
      "test": "-1|10"
    },
    "answer": {
      "abs": "b",
      "reverse": "yes",
      "test": "10|-1"
    }
  }
]);
