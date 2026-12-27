import { nextCase } from "../../tools/math/next-case.js";
import { worksheet } from "../../tools/math/worksheet.js";
const initial=context=>worksheet(context,[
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

export default nextCase(initial,{
  "mistake": {
    "half": 6,
    "height": 0.5
  },
  "answer": {
    "half": "13/2",
    "height": "5/2"
  }
});
