import { worksheet } from "../../tools/math/worksheet.js";
export default context=>worksheet(context,[
  {
    "mistake": {
      "a": 1,
      "b": 0
    },
    "answer": {
      "a": "x≠0",
      "b": "1"
    }
  },
  {
    "mistake": {
      "top": 5,
      "bottom": "2x",
      "test": 1
    },
    "answer": {
      "top": 5,
      "bottom": "x",
      "test": -1
    }
  },
  {
    "mistake": {
      "line": "loss",
      "x": 1,
      "den": 0
    },
    "answer": {
      "line": "full",
      "x": "{4}",
      "den": 3
    }
  },
  {
    "mistake": {
      "raw": 1,
      "final": "{1}"
    },
    "answer": {
      "raw": 1,
      "final": "leer"
    }
  }
]);
