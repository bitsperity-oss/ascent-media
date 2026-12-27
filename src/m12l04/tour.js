import { worksheet } from "../../tools/math/worksheet.js";
export default context=>worksheet(context,[
  {
    "mistake": {
      "error": 0.2,
      "fix": 0.2,
      "move": "none"
    },
    "answer": {
      "error": "6/5",
      "fix": "-1/5",
      "move": "same"
    }
  },
  {
    "mistake": {
      "one": 0.02,
      "all": 0.12,
      "reason": "root"
    },
    "answer": {
      "one": "0,2/10",
      "all": "1,2",
      "reason": "sum"
    }
  },
  {
    "mistake": {
      "delta": 0.6,
      "end": 9.6,
      "actions": [
        "cal"
      ]
    },
    "answer": {
      "delta": "-1,8",
      "end": "36/5",
      "actions": [
        "cal",
        "log"
      ]
    }
  }
]);
