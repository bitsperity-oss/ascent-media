import { worksheet } from "../../tools/math/worksheet.js";
export default context=>worksheet(context,[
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
