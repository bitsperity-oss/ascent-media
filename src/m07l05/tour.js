import { nextCase } from "../../tools/math/next-case.js";
import { worksheet } from "../../tools/math/worksheet.js";
const initial=context=>worksheet(context,[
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

export default nextCase(initial,{
  "mistake": {
    "total": 11,
    "loss": 25
  },
  "answer": {
    "total": 30,
    "loss": "6/30*100"
  }
});
