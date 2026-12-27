import { worksheet } from "../../tools/math/worksheet.js";
export default context=>worksheet(context,[
  {
    "mistake": {
      "a": 6,
      "b": 10,
      "d": 2
    },
    "answer": {
      "a": "2*6",
      "b": 20,
      "d": 4
    }
  },
  {
    "mistake": {
      "true": "max",
      "why": "4"
    },
    "answer": {
      "true": "divides",
      "why": "12 und 20 sind gerade. Beide sind durch 4 teilbar. Immer müsste auch hier gelten."
    },
    "self": true
  }
]);
