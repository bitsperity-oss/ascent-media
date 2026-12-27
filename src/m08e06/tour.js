import { nextCase } from "../../tools/math/next-case.js";
import { worksheet } from "../../tools/math/worksheet.js";
const initial=context=>worksheet(context,[
  {
    "mistake": {
      "forbid": -1,
      "factor": "x+1",
      "height": 0,
      "claim": "yes"
    },
    "answer": {
      "forbid": "x!=1",
      "factor": "x-1",
      "height": 2,
      "claim": "no"
    }
  }
]);

export default nextCase(initial,{
  "mistake": {
    "hole": 3,
    "reduced": "x+3",
    "height": 0
  },
  "answer": {
    "hole": "−3",
    "reduced": "-3+x",
    "height": -6
  }
});
