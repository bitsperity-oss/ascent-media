import { worksheet } from "../../tools/math/worksheet.js";
export default context=>worksheet(context,[
  {
    "mistake": {
      "rule": "plus",
      "n": "5"
    },
    "answer": {
      "rule": "times",
      "n": "2*3"
    }
  },
  {
    "mistake": {
      "half": "2",
      "rule": "times",
      "sum": "3"
    },
    "answer": {
      "half": "1/2",
      "rule": "plus",
      "sum": "6+1/2"
    }
  },
  {
    "mistake": {
      "rule": "times",
      "e": "13/6",
      "k": 2,
      "value": 64
    },
    "answer": {
      "rule": "minus",
      "e": "7/2",
      "k": 3,
      "value": "4³*2"
    }
  }
]);
