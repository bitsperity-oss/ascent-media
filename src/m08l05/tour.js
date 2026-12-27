import { worksheet } from "../../tools/math/worksheet.js";
export default context=>worksheet(context,[
  {
    "mistake": {
      "first": "4t+5",
      "second": "2t"
    },
    "answer": {
      "first": "5t+4",
      "second": "2(t+8)"
    }
  },
  {
    "mistake": {
      "t": "12/5",
      "v": 48,
      "after": "equal"
    },
    "answer": {
      "t": "12/3",
      "v": "4+5*4",
      "after": "a"
    }
  },
  {
    "mistake": {
      "height": "forced"
    },
    "answer": {
      "height": "unknown"
    }
  }
]);
