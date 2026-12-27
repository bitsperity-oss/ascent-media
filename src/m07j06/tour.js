import { worksheet } from "../../tools/math/worksheet.js";
export default context=>worksheet(context,[
  {
    "mistake": {
      "mean": 3,
      "median": 4,
      "range": 8
    },
    "answer": {
      "mean": "20/5",
      "median": 3,
      "range": 6
    }
  },
  {
    "mistake": {
      "mean": 76,
      "median": 3,
      "range": 6
    },
    "answer": {
      "mean": "18,4",
      "median": 3,
      "range": "80-2"
    }
  },
  {
    "mistake": {
      "why": "all",
      "new": 30
    },
    "answer": {
      "why": "max",
      "new": 5
    }
  }
]);
