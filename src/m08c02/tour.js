import { worksheet } from "../../tools/math/worksheet.js";
export default context=>worksheet(context,[
  {
    "mistake": {
      "first": "40",
      "last": "200",
      "function": "both"
    },
    "answer": {
      "first": "400/4",
      "last": "3*100",
      "function": "original"
    }
  }
]);
