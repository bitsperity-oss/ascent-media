import { worksheet } from "../../tools/math/worksheet.js";
export default context=>worksheet(context,[
  {
    "mistake": {
      "d": 6,
      "e": 3,
      "q": "8/14",
      "why": "raw"
    },
    "answer": {
      "d": -6,
      "e": -3,
      "q": "1/2",
      "why": "diff"
    }
  },
  {
    "mistake": {
      "a": 14,
      "b": 0,
      "s0": 14,
      "s1": 8,
      "s2": 5
    },
    "answer": {
      "a": 12,
      "b": 2,
      "s0": 12,
      "s1": 6,
      "s2": 3
    }
  },
  {
    "mistake": {
      "rule": "14*0,5^n",
      "next": "2,5",
      "gap": "2,75"
    },
    "answer": {
      "rule": "f(n)=12*2^(-n)+2",
      "next": "3,5",
      "gap": "3/4"
    }
  },
  {
    "mistake": {
      "par": "3,5",
      "claim": "all"
    },
    "answer": {
      "par": 5,
      "claim": "within"
    }
  }
]);
