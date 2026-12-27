import { worksheet } from "../../tools/math/worksheet.js";
export default context=>worksheet(context,[
  {
    "mistake": {
      "first0": "f",
      "second0": "f",
      "first2": "t",
      "second2": "t"
    },
    "answer": {
      "first0": "f",
      "second0": "t",
      "first2": "t",
      "second2": "t"
    }
  },
  {
    "mistake": {
      "new": 2,
      "when": "all"
    },
    "answer": {
      "new": 0,
      "when": "nz"
    }
  }
]);
