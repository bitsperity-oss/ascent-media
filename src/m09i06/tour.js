import { worksheet } from "../../tools/math/worksheet.js";
export default context=>worksheet(context,[
  {
    "mistake": {
      "y2": 20,
      "y3": 10,
      "y4": 5,
      "total": 5
    },
    "answer": {
      "y2": 20,
      "y3": 10,
      "y4": 5,
      "total": "40+20+10+5"
    }
  },
  {
    "mistake": {
      "start": 40,
      "q": 2,
      "upper": 4
    },
    "answer": {
      "start": 40,
      "q": "1/2",
      "upper": 3
    }
  },
  {
    "mistake": {
      "factor": "15/16",
      "shift": "last"
    },
    "answer": {
      "factor": "15/8",
      "shift": "shift"
    }
  }
]);
