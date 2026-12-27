import { nextCase } from "../../tools/math/next-case.js";
import { worksheet } from "../../tools/math/worksheet.js";
const initial=context=>worksheet(context,[
  {
    "mistake": {
      "which": "base",
      "path": "7",
      "s": "3/4",
      "t": "3/5"
    },
    "answer": {
      "which": "side",
      "path": 5,
      "s": "0,6",
      "t": "3/4"
    }
  }
]);

export default nextCase(initial,{
  "mistake": {
    "length": 17,
    "sin": "12/13",
    "tan": "12/5"
  },
  "answer": {
    "length": 13,
    "sin": "5/13",
    "tan": "5/12"
  }
});
