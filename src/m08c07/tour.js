import { worksheet } from "../../tools/math/worksheet.js";
export default context=>worksheet(context,[
  {
    "mistake": {
      "slope": "11/2",
      "start": "0",
      "rule": "5,5t"
    },
    "answer": {
      "slope": "9/3",
      "start": "11-2*3",
      "rule": "11+3(t-2)"
    }
  },
  {
    "answer": {
      "slope": "-4",
      "start": "22",
      "rule": "22-4t"
    }
  }
]);
