import { worksheet } from "../../tools/math/worksheet.js";
export default context=>worksheet(context,[
  {
    "mistake": {
      "q": "1,22",
      "pct": 22,
      "mid": 122,
      "why": "same"
    },
    "answer": {
      "q": "1,2",
      "pct": 20,
      "mid": 120,
      "why": "new"
    }
  },
  {
    "mistake": {
      "factor": "0,82",
      "loss": 18,
      "amount": 205
    },
    "answer": {
      "factor": "0,8",
      "loss": 20,
      "amount": 200
    }
  }
]);
