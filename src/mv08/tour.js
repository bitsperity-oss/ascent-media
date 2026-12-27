import { worksheet } from "../../tools/math/worksheet.js";
export default context=>worksheet(context,[
  {
    "mistake": {
      "missing": 12
    },
    "answer": {
      "missing": "8+4-5"
    }
  },
  {
    "mistake": {
      "missing": 8,
      "both": 30
    },
    "answer": {
      "missing": 8,
      "both": "7+8"
    }
  }
]);
