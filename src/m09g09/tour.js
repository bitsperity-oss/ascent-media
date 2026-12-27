import { worksheet } from "../../tools/math/worksheet.js";
export default context=>worksheet(context,[
  {
    "mistake": {
      "M": 24,
      "O": 132,
      "V": 96
    },
    "answer": {
      "M": 96,
      "O": 168,
      "V": 144
    }
  },
  {
    "mistake": {
      "slant": 4,
      "M": 48,
      "O": 84,
      "V": 60
    },
    "answer": {
      "slant": 5,
      "M": 60,
      "O": 96,
      "V": 48
    }
  },
  {
    "mistake": {
      "outer": 228,
      "inside": 156,
      "why": "one"
    },
    "answer": {
      "outer": 192,
      "inside": 192,
      "why": "two"
    }
  }
]);
