import { worksheet } from "../../tools/math/worksheet.js";
export default context=>worksheet(context,[
  {
    "mistake": {
      "panels": [
        "a",
        "c"
      ]
    },
    "answer": {
      "panels": [
        "a",
        "c",
        "d"
      ]
    }
  },
  {
    "mistake": {
      "roof": 48,
      "ends": 6,
      "all": 54
    },
    "answer": {
      "roof": "(3+4)*4",
      "ends": 12,
      "all": 40
    }
  }
]);
