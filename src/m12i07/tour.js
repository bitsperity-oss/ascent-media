import { worksheet } from "../../tools/math/worksheet.js";
export default context=>worksheet(context,[
  {
    "mistake": {
      "start": "1|0|3",
      "one": "2|2|2",
      "fixed": "z"
    },
    "answer": {
      "start": "1|0|-3",
      "one": "2|2|-2",
      "fixed": "xy"
    }
  },
  {
    "mistake": {
      "path": "1+2t|4t|2t-3",
      "v": "2|4|2",
      "time": "place"
    },
    "answer": {
      "path": "1+t|t+t|−(3-t)",
      "v": "1|2|1",
      "time": "same"
    }
  },
  {
    "mistake": {
      "speed": 6,
      "ref": 6,
      "reason": "twice"
    },
    "answer": {
      "speed": "√6",
      "ref": "sqrt(6)",
      "reason": "sign"
    }
  },
  {
    "mistake": {
      "t": 1,
      "p": "2|2|2",
      "gap": "0,5"
    },
    "answer": {
      "t": 3,
      "p": "4|6|0",
      "gap": 1
    }
  }
]);
