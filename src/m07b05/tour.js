import { worksheet } from "../../tools/math/worksheet.js";
export default context=>worksheet(context,[
  {
    "mistake": {
      "d": 7,
      "left": 1,
      "right": 1,
      "amount": "2/7"
    },
    "answer": {
      "d": 24,
      "left": 8,
      "right": 6,
      "amount": "14/24"
    }
  },
  {
    "mistake": {
      "d": 12,
      "left": 3,
      "right": 1,
      "amount": "2/12"
    },
    "answer": {
      "d": 12,
      "left": 9,
      "right": 2,
      "amount": "7/12"
    }
  },
  {
    "mistake": {
      "one": "1/3",
      "both": "2/3"
    },
    "answer": {
      "one": "1/4",
      "both": "0,5"
    }
  },
  {
    "mistake": {
      "cups": 6,
      "proof": "3/4"
    },
    "answer": {
      "cups": "3/4/(1/8)",
      "proof": "6*1/8"
    }
  }
]);
