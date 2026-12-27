import { worksheet } from "../../tools/math/worksheet.js";
export default context=>worksheet(context,[
  {
    "mistake": {
      "m": "42*10^-6",
      "mm": "4,2E-5"
    },
    "answer": {
      "m": "4.2 × 10⁻⁵",
      "mm": "4,2*10^(-2)"
    }
  },
  {
    "mistake": {
      "m": "8,4E-7",
      "mm": "8,4E4",
      "reason": "d"
    },
    "answer": {
      "m": "8,4*10^7",
      "mm": "8.4e10",
      "reason": "a"
    }
  }
]);
