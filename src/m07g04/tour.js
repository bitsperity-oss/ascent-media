import { worksheet } from "../../tools/math/worksheet.js";
export default context=>worksheet(context,[
  {
    "mistake": {
      "right": 8,
      "set": 8,
      "probe": 19
    },
    "answer": {
      "right": 8,
      "set": "{8/2}",
      "probe": "2*4+3"
    }
  },
  {
    "mistake": {
      "expanded": "2x+1",
      "set": "0",
      "proof": "a"
    },
    "answer": {
      "expanded": "x+x+2",
      "set": "ℚ",
      "proof": "b"
    }
  },
  {
    "mistake": {
      "reduced": "a",
      "set": "{0}",
      "zero": "a"
    },
    "answer": {
      "reduced": "b",
      "set": "∅",
      "zero": "b"
    }
  }
]);
