import { worksheet } from "../../tools/math/worksheet.js";
export default context=>worksheet(context,[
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
