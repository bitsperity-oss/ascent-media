import { worksheet } from "../../tools/math/worksheet.js";
export default context=>worksheet(context,[
  {
    "mistake": {
      "mirror": "only"
    },
    "answer": {
      "mirror": "same"
    }
  },
  {
    "mistake": {
      "scale": 0.5,
      "scaled": "both"
    },
    "answer": {
      "scale": 2,
      "scaled": "similar"
    }
  },
  {
    "mistake": {
      "ratio": 2,
      "verdict": "fit"
    },
    "answer": {
      "ratio": "9/5",
      "verdict": "off"
    }
  }
]);
