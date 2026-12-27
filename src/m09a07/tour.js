import { worksheet } from "../../tools/math/worksheet.js";
export default context=>worksheet(context,[
  {
    "mistake": {
      "base": 10,
      "rope": 10.2
    },
    "answer": {
      "base": 5,
      "rope": "10,2/2"
    }
  },
  {
    "mistake": {
      "square": "0,1²",
      "exact": "1,005",
      "rounded": "1,004",
      "metre": "no"
    },
    "answer": {
      "square": "5,1²-5²",
      "exact": "sqrt(5,1²−5²)",
      "rounded": "1,005",
      "metre": "yes"
    }
  }
]);
