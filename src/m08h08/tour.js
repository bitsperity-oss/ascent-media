import { worksheet } from "../../tools/math/worksheet.js";
export default context=>worksheet(context,[
  {
    "mistake": {
      "a": "5|0",
      "b": "2|1",
      "c": "10|0",
      "d": "12|6",
      "h": "12|6"
    },
    "answer": {
      "a": "5|0",
      "b": "2|1",
      "c": "10|0",
      "d": "12|6",
      "h": "4|2"
    }
  },
  {
    "mistake": {
      "middle": "4|2",
      "turn": "mirror",
      "same": "center"
    },
    "answer": {
      "middle": "8|4",
      "turn": "turn",
      "same": "normal"
    }
  },
  {
    "mistake": {
      "along": 2,
      "across": 6,
      "logic": "direct"
    },
    "answer": {
      "along": 2,
      "across": 2,
      "logic": "back"
    }
  }
]);
