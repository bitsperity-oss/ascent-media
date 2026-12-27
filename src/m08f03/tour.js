import { worksheet } from "../../tools/math/worksheet.js";
export default context=>worksheet(context,[
  {
    "mistake": {
      "area": 36,
      "length": "3√8",
      "square": 6
    },
    "answer": {
      "area": 72,
      "length": "6*sqrt(2)",
      "square": 36
    }
  },
  {
    "mistake": {
      "edge": "0,125",
      "cm": "1,25",
      "n": 4
    },
    "answer": {
      "edge": "1/2",
      "cm": 5,
      "n": 8
    }
  }
]);
