import { worksheet } from "../../tools/math/worksheet.js";
export default context=>worksheet(context,[
  {
    "mistake": {
      "in": 25,
      "out": 75,
      "proof": "square"
    },
    "answer": {
      "in": "12,5",
      "out": "87,5",
      "proof": "cube"
    }
  },
  {
    "mistake": {
      "ratio": "8/27",
      "level": "40/3"
    },
    "answer": {
      "ratio": "2/3",
      "level": 30
    }
  }
]);
