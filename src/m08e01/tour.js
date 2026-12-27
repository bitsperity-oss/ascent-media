import { worksheet } from "../../tools/math/worksheet.js";
export default context=>worksheet(context,[
  {
    "mistake": {
      "capacity": 24,
      "total": 15,
      "duration": 40,
      "seconds": 160
    },
    "answer": {
      "capacity": "3*8",
      "total": "3*5",
      "duration": "1,6",
      "seconds": "60+36"
    }
  },
  {
    "mistake": {
      "each": 3,
      "time": "8/5",
      "law": "tap"
    },
    "answer": {
      "each": "6/5",
      "time": 4,
      "law": "flow"
    }
  }
]);
