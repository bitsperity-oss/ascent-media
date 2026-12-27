import { nextCase } from "../../tools/math/next-case.js";
import { worksheet } from "../../tools/math/worksheet.js";
const initial=context=>worksheet(context,[
  {
    "mistake": {
      "time": 17,
      "level": 4,
      "gap": 8,
      "order": "a"
    },
    "answer": {
      "time": "8/2",
      "level": "13+4",
      "gap": 2,
      "order": "b"
    }
  }
]);

export default nextCase(initial,{
  "mistake": {
    "t": 12,
    "v": 2
  },
  "answer": {
    "t": 4,
    "v": "26-2*4"
  }
});
