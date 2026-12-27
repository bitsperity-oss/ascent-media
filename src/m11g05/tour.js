import { worksheet } from "../../tools/math/worksheet.js";
export default context=>worksheet(context,[
  {
    "mistake": {
      "position": "same",
      "v": "1|0|0",
      "point": "0|1|0"
    },
    "answer": {
      "position": "point",
      "v": "0|1|0",
      "point": "1|0|0"
    }
  },
  {
    "mistake": {
      "t": 1,
      "s": 0,
      "position": "point",
      "reason": "eq"
    },
    "answer": {
      "t": 1,
      "s": 0,
      "position": "skew",
      "reason": "yes"
    }
  },
  {
    "mistake": {
      "dir": "1|0|0",
      "position": "same",
      "axis": "z"
    },
    "answer": {
      "dir": "1|0|0",
      "position": "parallel",
      "axis": "y"
    }
  },
  {
    "mistake": {
      "rule": "tilt"
    },
    "answer": {
      "rule": "parallel"
    }
  }
]);
