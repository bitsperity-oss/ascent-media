import { nextCase } from "../../tools/math/next-case.js";
import { worksheet } from "../../tools/math/worksheet.js";
const initial=context=>worksheet(context,[
  {
    "mistake": {
      "first": "2/5",
      "second": "2/5",
      "pair": "4/25"
    },
    "answer": {
      "first": "2/5",
      "second": "1/4",
      "pair": "2/20"
    }
  }
]);

export default nextCase(initial,{
  "mistake": {
    "first": "4/7",
    "second": "3/7",
    "pair": "12/49"
  },
  "answer": {
    "first": "4/7",
    "second": "3/6",
    "pair": "4/7*3/6"
  }
});
