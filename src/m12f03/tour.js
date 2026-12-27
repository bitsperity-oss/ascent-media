import { worksheet } from "../../tools/math/worksheet.js";
export default context=>worksheet(context,[
  {
    "mistake": {
      "s": "cos x",
      "c": "-sin x",
      "e": "x*e^x"
    },
    "answer": {
      "s": "C-cos x",
      "c": "sin x+7",
      "e": "exp(x)"
    }
  },
  {
    "mistake": {
      "lower": -1,
      "upper": "exp(pi)-1",
      "zero": "sin"
    },
    "answer": {
      "lower": 0,
      "upper": "-cos(π)+sin(π)+exp(π)",
      "zero": "cos"
    }
  },
  {
    "mistake": {
      "sine": 0,
      "growth": "e^pi",
      "sum": "24,14"
    },
    "answer": {
      "sine": 2,
      "growth": "e^π-1",
      "sum": "exp(pi)+1"
    }
  }
]);
