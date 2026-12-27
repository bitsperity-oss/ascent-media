import { worksheet } from "../../tools/math/worksheet.js";
export default context=>worksheet(context,[
  {
    "mistake": {
      "formula": "u^4-13u+36",
      "roots": "2;3",
      "range": "any"
    },
    "answer": {
      "formula": "(u-4)(u-9)",
      "roots": "4;9",
      "range": "pos"
    }
  },
  {
    "mistake": {
      "four": "2",
      "nine": "3",
      "all": "2;3"
    },
    "answer": {
      "four": "-2;2",
      "nine": "3;-3",
      "all": "2;-2;-3;3"
    }
  },
  {
    "mistake": {
      "a": "4",
      "b": "26",
      "c": "9",
      "d": "39",
      "why": "squares"
    },
    "answer": {
      "a": "16",
      "b": "52",
      "c": "81",
      "d": "117",
      "why": "equal"
    }
  },
  {
    "mistake": {
      "gap": "2",
      "span": "3"
    },
    "answer": {
      "gap": "4",
      "span": "6"
    }
  }
]);
