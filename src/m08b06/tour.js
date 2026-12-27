import { worksheet } from "../../tools/math/worksheet.js";
export default context=>worksheet(context,[
  {
    "mistake": {
      "remove": "100",
      "add": "0",
      "result": "2400"
    },
    "answer": {
      "remove": "2*50",
      "add": "1",
      "result": "2401"
    }
  },
  {
    "answer": {
      "remove": "120",
      "add": "4",
      "result": "900-120+4"
    }
  }
]);
