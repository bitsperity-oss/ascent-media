import { worksheet } from "../../tools/math/worksheet.js";
export default context=>worksheet(context,[
  {
    "mistake": {
      "count": "empty",
      "why": "translated"
    },
    "answer": {
      "count": "point",
      "why": "different"
    }
  },
  {
    "mistake": {
      "count": "line",
      "why": "identical"
    },
    "answer": {
      "count": "empty",
      "why": "translated"
    }
  },
  {
    "mistake": {
      "count": "point",
      "why": "different"
    },
    "answer": {
      "count": "line",
      "why": "identical"
    }
  }
]);
