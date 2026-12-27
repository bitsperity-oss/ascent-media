import { worksheet } from "../../tools/math/worksheet.js";
export default context=>worksheet(context,[
  {
    "mistake": {
      "share": "3/4",
      "stock": 48,
      "power": "one"
    },
    "answer": {
      "share": "27/64",
      "stock": 27,
      "power": "three"
    }
  },
  {
    "mistake": {
      "time": 24,
      "full": 60,
      "gap": 36
    },
    "answer": {
      "time": "13,5",
      "full": 32,
      "gap": "18,5"
    }
  },
  {
    "mistake": {
      "total": 64,
      "catch": 120,
      "corner": "more"
    },
    "answer": {
      "total": 120,
      "catch": 56,
      "corner": "stop"
    }
  }
]);
