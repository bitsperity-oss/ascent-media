import { worksheet } from "../../tools/math/worksheet.js";
export default context=>worksheet(context,[
  {
    "mistake": {
      "G": 12,
      "M": 35,
      "O": 82,
      "V": 94
    },
    "answer": {
      "G": "3*4",
      "M": 70,
      "O": 94,
      "V": 60
    }
  },
  {
    "mistake": {
      "G": 12.56,
      "M": "10pi",
      "O": "24π",
      "V": "28π"
    },
    "answer": {
      "G": "(2^2)*pi",
      "M": "20π",
      "O": "20pi+8pi",
      "V": "4π*5"
    }
  },
  {
    "mistake": {
      "less": "q",
      "more": "q"
    },
    "answer": {
      "less": "c",
      "more": "c"
    }
  }
]);
