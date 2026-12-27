import { worksheet } from "../../tools/math/worksheet.js";
export default context=>worksheet(context,[
  {
    "mistake": {
      "arc": 90,
      "proof": "direct"
    },
    "answer": {
      "arc": 180,
      "proof": "back"
    }
  },
  {
    "mistake": {
      "o": "0|0",
      "radius": 10,
      "which": "length"
    },
    "answer": {
      "o": "0|2",
      "radius": 5,
      "which": "right"
    }
  }
]);
