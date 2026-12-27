import { worksheet } from "../../tools/math/worksheet.js";
export default context=>worksheet(context,[
  {
    "mistake": {
      "interest": "10",
      "principal": "110",
      "debt": "90"
    },
    "answer": {
      "interest": "200*0,05",
      "principal": "110-10",
      "debt": "100"
    }
  },
  {
    "mistake": {
      "cost": "10",
      "end": "110",
      "test": "negative"
    },
    "answer": {
      "cost": "5",
      "end": "100*1,05",
      "test": "zero"
    }
  }
]);
