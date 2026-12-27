import { worksheet } from "../../tools/math/worksheet.js";
export default context=>worksheet(context,[
  {
    "mistake": {
      "low": 0,
      "high": 1,
      "order": "up"
    },
    "answer": {
      "low": -1,
      "high": 1,
      "order": "none"
    }
  },
  {
    "mistake": {
      "a": 0,
      "b": 1,
      "step": "down"
    },
    "answer": {
      "a": 0,
      "b": 1,
      "step": "up"
    }
  },
  {
    "mistake": {
      "logic": "both"
    },
    "answer": {
      "logic": "witness"
    }
  }
]);
