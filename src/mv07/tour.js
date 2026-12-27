import { worksheet } from "../../tools/math/worksheet.js";
export default context=>worksheet(context,[
  {
    "mistake": {
      "all": 9
    },
    "answer": {
      "all": "4*3*2"
    }
  },
  {
    "mistake": {
      "count": 45,
      "core": 5
    },
    "answer": {
      "count": "5*9",
      "core": "5-2"
    }
  }
]);
