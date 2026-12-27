import { worksheet } from "../../tools/math/worksheet.js";
export default context=>worksheet(context,[
  {
    "mistake": {
      "p": "4/6",
      "why": "debt"
    },
    "answer": {
      "p": "3/6",
      "why": "independent"
    }
  },
  {
    "mistake": {
      "count": 6,
      "p": "0,5",
      "claim": "same"
    },
    "answer": {
      "count": 4,
      "p": "3/4",
      "claim": "gone"
    }
  }
]);
