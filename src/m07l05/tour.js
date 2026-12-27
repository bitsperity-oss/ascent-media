import { worksheet } from "../../tools/math/worksheet.js";
export default context=>worksheet(context,[
  {
    "mistake": {
      "all": "24",
      "lost": "6",
      "rate": "100/3"
    },
    "answer": {
      "all": "3*8",
      "lost": "24-18",
      "rate": "6/24*100"
    }
  },
  {
    "mistake": {
      "relative": "1/4",
      "cause": "pipe"
    },
    "answer": {
      "relative": "6/18",
      "cause": "uncertain"
    }
  }
]);
