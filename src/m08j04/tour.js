import { worksheet } from "../../tools/math/worksheet.js";
export default context=>worksheet(context,[
  {
    "mistake": {
      "fixed": [
        "min",
        "mid"
      ],
      "span": 28
    },
    "answer": {
      "fixed": [
        "min",
        "q1",
        "mid",
        "q3"
      ],
      "span": 27
    }
  },
  {
    "mistake": {
      "iqr": 27,
      "bound": 6,
      "claim": "delete"
    },
    "answer": {
      "iqr": 4,
      "bound": "6+1,5*4",
      "claim": "keep"
    }
  }
]);
