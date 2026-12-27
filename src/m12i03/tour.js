import { worksheet } from "../../tools/math/worksheet.js";
export default context=>worksheet(context,[
  {
    "mistake": {
      "length": 9,
      "eq": "2x−y+2z=6"
    },
    "answer": {
      "length": 3,
      "eq": "(2x−y+2z−6)/3=0"
    }
  },
  {
    "mistake": {
      "left": 9,
      "r": 3,
      "d": 3,
      "why": "z"
    },
    "answer": {
      "left": 9,
      "r": 3,
      "d": 1,
      "why": "same"
    }
  },
  {
    "mistake": {
      "F": "7/3|2/3|4/3",
      "h": 1
    },
    "answer": {
      "F": "7/3|4/3|4/3",
      "h": -1
    }
  }
]);
