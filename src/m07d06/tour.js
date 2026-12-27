import { worksheet } from "../../tools/math/worksheet.js";
export default context=>worksheet(context,[
  {
    "mistake": {
      "y0": 3,
      "y1": 6,
      "y2": 12,
      "rule": "p"
    },
    "answer": {
      "y0": 6,
      "y1": "3*4",
      "y2": 24,
      "rule": "q"
    }
  },
  {
    "mistake": {
      "y0": 12,
      "y1": 24,
      "y2": 48,
      "rule": "q"
    },
    "answer": {
      "y0": 12,
      "y1": 6,
      "y2": 3,
      "rule": "p"
    }
  },
  {
    "mistake": {
      "q": "5/24",
      "v": 12
    },
    "answer": {
      "q": "4,8",
      "v": 48
    }
  }
]);
