import { worksheet } from "../../tools/math/worksheet.js";
export default context=>worksheet(context,[
  {
    "mistake": {
      "a": "18",
      "b": "2,25"
    },
    "answer": {
      "a": "2+18/100",
      "b": "43/20"
    }
  },
  {
    "mistake": {
      "zero": "10",
      "delta": "-7",
      "order": "b"
    },
    "answer": {
      "zero": "200-190",
      "delta": "10-7",
      "order": "a"
    }
  },
  {
    "mistake": {
      "newA": "398",
      "newB": "395",
      "why": "move"
    },
    "answer": {
      "newA": "218-180",
      "newB": "35",
      "why": "same"
    }
  }
]);
