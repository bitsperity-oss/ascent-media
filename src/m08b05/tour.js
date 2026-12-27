import { worksheet } from "../../tools/math/worksheet.js";
export default context=>worksheet(context,[
  {
    "mistake": {
      "sum": "x²+8x+16",
      "diff": "(x-4)(x+4)",
      "both": "(x-4)^2"
    },
    "answer": {
      "sum": "(4+x)^2",
      "diff": "(4-x)(4-x)",
      "both": "(x+4)(x-4)"
    }
  },
  {
    "mistake": {
      "left": "9",
      "right": "9",
      "why": "cancel"
    },
    "answer": {
      "left": "1",
      "right": "5²-16",
      "why": "add"
    }
  }
]);
