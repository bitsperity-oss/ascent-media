import { worksheet } from "../../tools/math/worksheet.js";
export default context=>worksheet(context,[
  {
    "mistake": {
      "all": "2",
      "probe": "-1",
      "x": "-1;2",
      "why": "dom"
    },
    "answer": {
      "all": "2;-1",
      "probe": "1",
      "x": "2",
      "why": "sign"
    }
  },
  {
    "mistake": {
      "bound": "0",
      "fake": "4",
      "answer": "-3;4",
      "safe": "domain"
    },
    "answer": {
      "bound": "-12",
      "fake": "-3",
      "answer": "4",
      "safe": "positive"
    }
  }
]);
