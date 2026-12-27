import { worksheet } from "../../tools/math/worksheet.js";
export default context=>worksheet(context,[
  {
    "mistake": {
      "M": "12π",
      "O": "33π",
      "V": "12π"
    },
    "answer": {
      "M": "2pi*3*4",
      "O": "24π+18π",
      "V": "36pi"
    }
  },
  {
    "mistake": {
      "s": 4,
      "M": "12π",
      "O": "21π",
      "V": "15π"
    },
    "answer": {
      "s": 5,
      "M": "15pi",
      "O": "24π",
      "V": "12pi"
    }
  },
  {
    "mistake": {
      "cut": "24",
      "share": "1/3",
      "compare": "third"
    },
    "answer": {
      "cut": "24π",
      "share": "24/42",
      "compare": "different"
    }
  }
]);
