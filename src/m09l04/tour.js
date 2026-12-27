import { worksheet } from "../../tools/math/worksheet.js";
export default context=>worksheet(context,[
  {
    "mistake": {
      "sensor": "v",
      "r": "1/4",
      "a": "1/8",
      "v": "1/4"
    },
    "answer": {
      "sensor": "a",
      "r": "0,5",
      "a": "1/4",
      "v": "1/8"
    }
  },
  {
    "mistake": {
      "test": "empty",
      "reading": "3/4"
    },
    "answer": {
      "test": "between",
      "reading": "9/16"
    }
  }
]);
