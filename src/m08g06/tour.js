import { worksheet } from "../../tools/math/worksheet.js";
export default context=>worksheet(context,[
  {
    "mistake": {
      "parts": [
        "MA",
        "MB"
      ]
    },
    "answer": {
      "parts": [
        "MA",
        "MB",
        "MC"
      ]
    }
  },
  {
    "mistake": {
      "reason": "single",
      "angle": 180,
      "limit": "same"
    },
    "answer": {
      "reason": "twice",
      "angle": 90,
      "limit": "flat"
    }
  }
]);
