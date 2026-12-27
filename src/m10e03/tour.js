import { worksheet } from "../../tools/math/worksheet.js";
export default context=>worksheet(context,[
  {
    "mistake": {
      "left": "100",
      "right": "100",
      "case": "b"
    },
    "answer": {
      "left": "-100",
      "right": "100",
      "case": "a"
    }
  },
  {
    "mistake": {
      "left": "-100",
      "right": "100",
      "case": "a"
    },
    "answer": {
      "left": "100",
      "right": "100",
      "case": "b"
    }
  },
  {
    "mistake": {
      "rule": "b",
      "case": "a",
      "y": "1",
      "domain": "a"
    },
    "answer": {
      "rule": "b",
      "case": "c",
      "y": "2",
      "domain": "b"
    }
  }
]);
