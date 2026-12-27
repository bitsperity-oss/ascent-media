import { worksheet } from "../../tools/math/worksheet.js";
export default context=>worksheet(context,[
  {
    "mistake": {
      "rule": "8*(1/2)^n",
      "four": 14
    },
    "answer": {
      "rule": "8*(1/2)^(n-1)",
      "four": 15
    }
  },
  {
    "mistake": {
      "part": "early",
      "time": 8,
      "why": "small"
    },
    "answer": {
      "part": "good",
      "time": 16,
      "why": "zero"
    }
  },
  {
    "mistake": {
      "count": 7,
      "before": "1/4",
      "after": "1/8"
    },
    "answer": {
      "count": 8,
      "before": "16/2^7",
      "after": "1/16"
    }
  },
  {
    "mistake": {
      "clock": 24,
      "limit": "fixed"
    },
    "answer": {
      "clock": "22,9375",
      "limit": "infinite"
    }
  }
]);
