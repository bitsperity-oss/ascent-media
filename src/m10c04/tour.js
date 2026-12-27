import { worksheet } from "../../tools/math/worksheet.js";
export default context=>worksheet(context,[
  {
    "mistake": {
      "z": "π",
      "h": "pi/2",
      "l": "3pi/2",
      "p": "2pi"
    },
    "answer": {
      "z": "π/2",
      "h": "pi/4",
      "l": "3π/4",
      "p": "π"
    }
  },
  {
    "mistake": {
      "z": "kπ",
      "h": "pi/4",
      "max": 1,
      "l": "π/4+kπ",
      "min": -1
    },
    "answer": {
      "z": "-π(k+2)/2",
      "h": "π/4+kπ",
      "max": 3,
      "l": "-pi/4+k*pi",
      "min": -3
    }
  },
  {
    "mistake": {
      "h": "π/4",
      "l": "-3π/4",
      "why": "even"
    },
    "answer": {
      "h": "-3π/4",
      "l": "-pi/4",
      "why": "all"
    }
  }
]);
