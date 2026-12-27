import { nextCase } from "../../tools/math/next-case.js";
import { worksheet } from "../../tools/math/worksheet.js";
const initial=context=>worksheet(context,[
  {
    "mistake": {
      "r": "4",
      "p": "12",
      "op": "minus",
      "answer": "-8"
    },
    "answer": {
      "r": "2",
      "p": "2³",
      "op": "inverse",
      "answer": "1/8"
    }
  }
]);

export default nextCase(initial,{
  "mistake": {
    "root": 9,
    "positive": 6,
    "negative": "-6"
  },
  "answer": {
    "root": 3,
    "positive": "3²",
    "negative": "1/9"
  }
});
