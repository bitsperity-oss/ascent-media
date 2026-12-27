import { worksheet } from "../../tools/math/worksheet.js";
export default context=>worksheet(context,[
  {
    "mistake": {
      "a": 1,
      "b": 1,
      "roots": "0",
      "error": "hit"
    },
    "answer": {
      "a": "1/(-1)",
      "b": 1,
      "roots": "∅",
      "error": "gap"
    }
  },
  {
    "mistake": {
      "value": -1,
      "roots": "0",
      "reason": "all"
    },
    "answer": {
      "value": 1,
      "roots": "leer",
      "reason": "jump"
    }
  },
  {
    "mistake": {
      "roots": "leer",
      "logic": "no"
    },
    "answer": {
      "roots": "{0}",
      "logic": "direct"
    }
  }
]);
