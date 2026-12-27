import { nextCase } from "../../tools/math/next-case.js";
import { worksheet } from "../../tools/math/worksheet.js";
const initial=context=>worksheet(context,[
  {
    "mistake": {
      "scale": "1/6",
      "tree": 18,
      "assume": [
        "side",
        "flat"
      ]
    },
    "answer": {
      "scale": 6,
      "tree": 9,
      "assume": [
        "flat",
        "side",
        "top"
      ]
    }
  }
]);

export default nextCase(initial,{
  "mistake": {
    "scale": "2/5",
    "shadow": "6/5"
  },
  "answer": {
    "scale": "5/2",
    "shadow": "7,5"
  }
});
