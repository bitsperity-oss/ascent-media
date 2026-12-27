import { worksheet } from "../../tools/math/worksheet.js";
export default context=>worksheet(context,[
  {
    "mistake": {
      "g": "k",
      "q": "80/60",
      "p": 0.75
    },
    "answer": {
      "g": "s",
      "q": "0,75",
      "p": 75
    }
  },
  {
    "mistake": {
      "part": 5,
      "rest": 75
    },
    "answer": {
      "part": 4,
      "rest": 76
    }
  },
  {
    "mistake": {
      "interest": 206,
      "value": 6
    },
    "answer": {
      "interest": "200*3/100",
      "value": 206
    }
  },
  {
    "mistake": {
      "second": "6,18",
      "all": "12,18"
    },
    "answer": {
      "second": 6,
      "all": 12
    }
  }
]);
