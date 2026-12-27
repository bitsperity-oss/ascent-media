import { worksheet } from "../../tools/math/worksheet.js";
export default context=>worksheet(context,[
  {
    "mistake": {
      "n": 7,
      "p": "3/7",
      "why": "yellow"
    },
    "answer": {
      "n": 6,
      "p": "0,5",
      "why": "after"
    }
  },
  {
    "mistake": {
      "rg": "1/2"
    },
    "answer": {
      "rg": "12/42"
    }
  }
]);
