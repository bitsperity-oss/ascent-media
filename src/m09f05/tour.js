import { worksheet } from "../../tools/math/worksheet.js";
export default context=>worksheet(context,[
  {
    "mistake": {
      "part": "3/4",
      "angle": "135"
    },
    "answer": {
      "part": "135/360",
      "angle": "3pi/4"
    }
  },
  {
    "mistake": {
      "arc": "8+3π",
      "area": "12π",
      "perim": "3π"
    },
    "answer": {
      "arc": "4*3π/4",
      "area": "3/8*16π",
      "perim": "3pi+8"
    }
  },
  {
    "mistake": {
      "wet": "27π/8",
      "claim": "even"
    },
    "answer": {
      "wet": "(16-1)*3π/8",
      "claim": "only"
    }
  }
]);
