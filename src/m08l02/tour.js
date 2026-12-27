import { worksheet } from "../../tools/math/worksheet.js";
export default context=>worksheet(context,[
  {
    "mistake": {
      "inlet": "volume",
      "stock": "supply",
      "level": "cm"
    },
    "answer": {
      "inlet": "supply",
      "stock": "volume",
      "level": "cm"
    }
  },
  {
    "mistake": {
      "a": 20,
      "b": 50,
      "why": "rate"
    },
    "answer": {
      "a": 2,
      "b": 5,
      "why": "shape"
    }
  }
]);
