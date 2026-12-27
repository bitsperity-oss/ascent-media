import { nextCase } from "../../tools/math/next-case.js";
import { worksheet } from "../../tools/math/worksheet.js";
const initial=context=>worksheet(context,[
  {
    "mistake": {
      "x": 8,
      "area": 32,
      "proof": "sample"
    },
    "answer": {
      "x": 6,
      "area": 36,
      "proof": "sign"
    }
  }
]);

export default nextCase(initial,{
  "mistake": {
    "h": 6,
    "M": 36,
    "loss": 77
  },
  "answer": {
    "h": 9,
    "M": 81,
    "loss": "(7-9)²"
  }
});
