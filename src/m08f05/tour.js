import { worksheet } from "../../tools/math/worksheet.js";
export default context=>worksheet(context,[
  {
    "mistake": {
      "one": 7,
      "two": 7,
      "extra": 0
    },
    "answer": {
      "one": 5,
      "two": 7,
      "extra": "2*3*4"
    }
  },
  {
    "mistake": {
      "one": 12,
      "two": 12,
      "why": "example"
    },
    "answer": {
      "one": 12,
      "two": "3*4",
      "why": "square"
    }
  },
  {
    "mistake": {
      "result": "9/16",
      "limit": "all"
    },
    "answer": {
      "result": "3/4",
      "limit": "positive"
    }
  }
]);
