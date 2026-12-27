import { worksheet } from "../../tools/math/worksheet.js";
export default context=>worksheet(context,[
  {
    "mistake": {
      "median": 4,
      "mean": 2
    },
    "answer": {
      "median": 2,
      "mean": "12/3"
    }
  },
  {
    "mistake": {
      "median": 3,
      "mean": 15
    },
    "answer": {
      "median": 3,
      "mean": 5
    }
  }
]);
