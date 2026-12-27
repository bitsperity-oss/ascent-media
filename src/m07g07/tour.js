import { worksheet } from "../../tools/math/worksheet.js";
export default context=>worksheet(context,[
  {
    "mistake": {
      "range": "x>=4",
      "limit": 4,
      "next": 6
    },
    "answer": {
      "range": "4>=x",
      "limit": 4,
      "next": 2
    }
  },
  {
    "mistake": {
      "range": "x≥-2",
      "test": 5
    },
    "answer": {
      "range": "x > −2",
      "test": 5
    }
  }
]);
