import { worksheet } from "../../tools/math/worksheet.js";
export default context=>worksheet(context,[
  {
    "mistake": {
      "net": 12,
      "end": 0,
      "total": 0
    },
    "answer": {
      "net": 0,
      "end": 8,
      "total": 12
    }
  },
  {
    "mistake": {
      "lost": 0,
      "end": 8,
      "delta": 0,
      "extra": "reverse"
    },
    "answer": {
      "lost": 2,
      "end": 6,
      "delta": -2,
      "extra": "loss"
    }
  }
]);
