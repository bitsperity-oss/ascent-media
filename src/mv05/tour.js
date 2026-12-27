import { worksheet } from "../../tools/math/worksheet.js";
export default context=>worksheet(context,[
  {
    "mistake": {
      "litres": "10"
    },
    "answer": {
      "litres": "1000/1000"
    }
  },
  {
    "mistake": {
      "layer": 100,
      "litres": "0,5"
    },
    "answer": {
      "layer": "20*10",
      "litres": 1
    }
  }
]);
