import { worksheet } from "../../tools/math/worksheet.js";
export default context=>worksheet(context,[
  {
    "mistake": {
      "d": 2,
      "a": 10,
      "q": 3,
      "b": 12,
      "unique": "sure"
    },
    "answer": {
      "d": 2,
      "a": 10,
      "q": "1,5",
      "b": "27/2",
      "unique": "open"
    }
  },
  {
    "mistake": {
      "nextA": 4,
      "nextB": 2,
      "which": "b"
    },
    "answer": {
      "nextA": 0,
      "nextB": "16/3",
      "which": "a"
    }
  }
]);
