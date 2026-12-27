import { nextCase } from "../../tools/math/next-case.js";
import { worksheet } from "../../tools/math/worksheet.js";
const initial=context=>worksheet(context,[
  {
    "mistake": {
      "need": 23,
      "time": "23/3"
    },
    "answer": {
      "need": 18,
      "time": 6
    }
  },
  {
    "mistake": {
      "start": 0,
      "stock": 46,
      "what": "total"
    },
    "answer": {
      "start": 5,
      "stock": "5+12*3",
      "what": "gain"
    }
  }
]);

export default nextCase(initial,{
  "mistake": {
    "t": 4,
    "empty": 12,
    "end": "neg"
  },
  "answer": {
    "t": 6,
    "empty": 10,
    "end": "zero"
  }
});
