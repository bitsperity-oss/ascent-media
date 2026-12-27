import { worksheet } from "../../tools/math/worksheet.js";
export default context=>worksheet(context,[
  {
    "mistake": {
      "direction": "both",
      "counter": 3
    },
    "answer": {
      "direction": "one",
      "counter": -3
    }
  },
  {
    "mistake": {
      "cond": "nz",
      "absolute": -5
    },
    "answer": {
      "cond": "pos",
      "absolute": 5
    }
  }
]);
