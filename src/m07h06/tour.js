import { worksheet } from "../../tools/math/worksheet.js";
export default context=>worksheet(context,[
  {
    "mistake": {
      "sum": 142,
      "a": 38,
      "b": 104
    },
    "answer": {
      "sum": 142,
      "a": "142/2",
      "b": 71
    }
  },
  {
    "mistake": {
      "count": 4,
      "sum": 360,
      "why": "a"
    },
    "answer": {
      "count": 2,
      "sum": "80+90+110+80",
      "why": "b"
    }
  }
]);
