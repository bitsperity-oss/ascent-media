import { nextCase } from "../../tools/math/next-case.js";
import { worksheet } from "../../tools/math/worksheet.js";
const initial=context=>worksheet(context,[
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

export default nextCase(initial,{
  "mistake": {
    "c": 34,
    "b": 112,
    "radii": "side"
  },
  "answer": {
    "c": 90,
    "b": 56,
    "radii": "length"
  }
});
