import { worksheet } from "../../tools/math/worksheet.js";
export default context=>worksheet(context,[
  {
    "mistake": {
      "cups": "3/8"
    },
    "answer": {
      "cups": "1,5/(1/4)"
    }
  },
  {
    "mistake": {
      "cups": 4,
      "back": "2*3/4"
    },
    "answer": {
      "cups": 4,
      "back": "4*(3/8)"
    }
  }
]);
