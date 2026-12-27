import { worksheet } from "../../tools/math/worksheet.js";
export default context=>worksheet(context,[
  {
    "mistake": {
      "product": "3|2|1",
      "n": "0|0|0"
    },
    "answer": {
      "product": "18|12|6",
      "n": "-1|-2/3|-1/3"
    }
  },
  {
    "mistake": {
      "u": 0,
      "v": -12,
      "form": "origin"
    },
    "answer": {
      "u": 0,
      "v": 0,
      "form": "start"
    }
  },
  {
    "mistake": {
      "d": 6,
      "eq": "3x+2y+z=0"
    },
    "answer": {
      "d": 6,
      "eq": "1=x/2+y/3+z/6"
    }
  },
  {
    "mistake": {
      "z": "3x+2y-6",
      "s": 1,
      "t": 1,
      "surface": "both"
    },
    "answer": {
      "z": "z = 6−(3x+2y)",
      "s": 1,
      "t": 1,
      "surface": "p"
    }
  }
]);
