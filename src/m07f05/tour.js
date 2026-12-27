import { worksheet } from "../../tools/math/worksheet.js";
export default context=>worksheet(context,[
  {
    "mistake": {
      "rule": "3x+3"
    },
    "answer": {
      "rule": "6+3x"
    }
  },
  {
    "mistake": {
      "value": "34+6"
    },
    "answer": {
      "value": "18"
    }
  },
  {
    "mistake": {
      "x": "4",
      "probe": "21"
    },
    "answer": {
      "x": "5",
      "probe": "2(5+3)+5"
    }
  }
]);
