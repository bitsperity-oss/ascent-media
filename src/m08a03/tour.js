import { worksheet } from "../../tools/math/worksheet.js";
export default context=>worksheet(context,[
  {
    "mistake": {
      "next": "8",
      "first": "0",
      "jump": "2",
      "rule": "2n-1"
    },
    "answer": {
      "next": "6+2",
      "first": "2",
      "jump": "4-2",
      "rule": "2+2(n-1)"
    }
  }
]);
