import { worksheet } from "../../tools/math/worksheet.js";
export default context=>worksheet(context,[
  {
    "mistake": {
      "pay": "10,50",
      "first": "120,50",
      "interest": "10"
    },
    "answer": {
      "pay": "21/2,1",
      "first": "100*1,1+10",
      "interest": "12"
    }
  },
  {
    "mistake": {
      "rate": "10",
      "sub": "142",
      "proof": "few"
    },
    "answer": {
      "rate": "100/10",
      "sub": "142-10",
      "proof": "order"
    }
  }
]);
