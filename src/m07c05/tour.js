import { worksheet } from "../../tools/math/worksheet.js";
export default context=>worksheet(context,[
  {
    "mistake": {
      "small": "a",
      "steps": 1
    },
    "answer": {
      "small": "b",
      "steps": 1
    }
  },
  {
    "mistake": {
      "difference": -7
    },
    "answer": {
      "difference": "-2+5"
    }
  },
  {
    "mistake": {
      "p": "-1,5",
      "why": "sum"
    },
    "answer": {
      "p": "3/2",
      "why": "dist"
    }
  },
  {
    "mistake": {
      "q": "1,5",
      "p": "(-4)*1,5"
    },
    "answer": {
      "q": "−1,5",
      "p": "(-4)*(-3/2)"
    }
  }
]);
