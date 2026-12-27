import { worksheet } from "../../tools/math/worksheet.js";
export default context=>worksheet(context,[
  {
    "mistake": {
      "bags": "x+y=23",
      "seeds": "x+y=5"
    },
    "answer": {
      "bags": "5-y=x",
      "seeds": "46=6x+14y"
    }
  },
  {
    "mistake": {
      "x": 2,
      "y": 3,
      "bag": [
        "1"
      ]
    },
    "answer": {
      "x": 3,
      "y": 2,
      "bag": [
        "4"
      ]
    }
  },
  {
    "mistake": {
      "trial": "2",
      "possible": "round"
    },
    "answer": {
      "trial": "9/4",
      "possible": "no"
    }
  }
]);
