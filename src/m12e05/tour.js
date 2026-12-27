import { worksheet } from "../../tools/math/worksheet.js";
export default context=>worksheet(context,[
  {
    "mistake": {
      "zero": 1,
      "verdict": "yes"
    },
    "answer": {
      "zero": 0,
      "verdict": "low"
    }
  },
  {
    "mistake": {
      "A": "(x-a)^2",
      "a": 1
    },
    "answer": {
      "A": "(x-a)(x+a)",
      "a": -1
    }
  },
  {
    "mistake": {
      "starts": "2",
      "when": "flip"
    },
    "answer": {
      "starts": "{2; -2}",
      "when": "right"
    }
  }
]);
