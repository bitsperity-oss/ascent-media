import { worksheet } from "../../tools/math/worksheet.js";
export default context=>worksheet(context,[
  {
    "mistake": {
      "size": 3
    },
    "answer": {
      "size": "18/3"
    }
  },
  {
    "mistake": {
      "size": 10,
      "why": "same"
    },
    "answer": {
      "size": 10,
      "why": "diff"
    }
  }
]);
