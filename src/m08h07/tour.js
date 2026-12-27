import { worksheet } from "../../tools/math/worksheet.js";
export default context=>worksheet(context,[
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
