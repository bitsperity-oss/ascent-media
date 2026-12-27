import { worksheet } from "../../tools/math/worksheet.js";
export default context=>worksheet(context,[
  {
    "mistake": {
      "twelve": "2*6",
      "twenty": "2*2*5"
    },
    "answer": {
      "twelve": "3*2²",
      "twenty": "2^2*5"
    }
  },
  {
    "mistake": {
      "d": 4,
      "limit": "high"
    },
    "answer": {
      "d": "2^2",
      "limit": "low"
    }
  },
  {
    "mistake": {
      "v": 240,
      "reason": "sum"
    },
    "answer": {
      "v": "3*20",
      "reason": "max"
    }
  }
]);
