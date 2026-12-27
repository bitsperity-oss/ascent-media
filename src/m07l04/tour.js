import { worksheet } from "../../tools/math/worksheet.js";
export default context=>worksheet(context,[
  {
    "mistake": {
      "k": 4,
      "condition": "number"
    },
    "answer": {
      "k": "4/2",
      "condition": "rate"
    }
  },
  {
    "mistake": {
      "a": 8,
      "b": 16,
      "factor": 2
    },
    "answer": {
      "a": "10-2",
      "b": "20-2",
      "factor": "18/8"
    }
  }
]);
