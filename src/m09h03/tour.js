import { worksheet } from "../../tools/math/worksheet.js";
export default context=>worksheet(context,[
  {
    "mistake": {
      "a": "1",
      "b": "2",
      "why": "pos"
    },
    "answer": {
      "a": "x≠2",
      "b": "0",
      "why": "nz"
    }
  },
  {
    "mistake": {
      "b": "-3",
      "c": "2",
      "x": "4",
      "y": "3"
    },
    "answer": {
      "b": "-3",
      "c": "-4",
      "x": "{4;-1}",
      "y": "-2"
    }
  },
  {
    "mistake": {
      "square": "4",
      "x": "-2",
      "reason": "no"
    },
    "answer": {
      "square": "4",
      "x": "2;-2",
      "reason": "yes"
    }
  }
]);
