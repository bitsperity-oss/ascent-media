import { worksheet } from "../../tools/math/worksheet.js";
export default context=>worksheet(context,[
  {
    "mistake": {
      "first": 2,
      "change": 2,
      "two": 14
    },
    "answer": {
      "first": "10*6/5",
      "change": "12/5",
      "two": "10*1.2^2"
    }
  },
  {
    "mistake": {
      "B": "10(1+0.2t)",
      "final": "14.4",
      "gap": 0
    },
    "answer": {
      "B": "10exp(t/5)",
      "final": "10*e^0.4",
      "gap": "0,52"
    }
  },
  {
    "mistake": {
      "k": ".2",
      "test": "once"
    },
    "answer": {
      "k": "ln(1.2)",
      "test": "all"
    }
  }
]);
