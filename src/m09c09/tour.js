import { worksheet } from "../../tools/math/worksheet.js";
export default context=>worksheet(context,[
  {
    "mistake": {
      "r": "3",
      "s": "1/125"
    },
    "answer": {
      "r": "1/3",
      "s": "1/5"
    }
  },
  {
    "mistake": {
      "r": "2",
      "a": "1/5"
    },
    "answer": {
      "r": "2/3",
      "a": "1/25"
    }
  },
  {
    "mistake": {
      "cm": "0,3",
      "m": "0,09",
      "l": "0,027"
    },
    "answer": {
      "cm": "30",
      "m": "6*0,3²",
      "l": "3³"
    }
  }
]);
