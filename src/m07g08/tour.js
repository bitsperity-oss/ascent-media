import { worksheet } from "../../tools/math/worksheet.js";
export default context=>worksheet(context,[
  {
    "mistake": {
      "formula": "G*V",
      "when": "a"
    },
    "answer": {
      "formula": "h = V : G",
      "when": "b"
    }
  },
  {
    "mistake": {
      "h": 4,
      "unit": "m2",
      "probe": 60
    },
    "answer": {
      "h": "60/15",
      "unit": "m",
      "probe": "15*4"
    }
  },
  {
    "mistake": {
      "zero": "z",
      "nonzero": "a",
      "argument": "h = 0"
    },
    "answer": {
      "zero": "all",
      "nonzero": "b",
      "argument": "Jede reelle Höhe ergibt mit G = 0 null, nie 60. Teilen durch null geht nicht. Ein Speicher hat G > 0."
    },
    "self": true
  }
]);
