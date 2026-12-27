import { worksheet } from "../../tools/math/worksheet.js";
export default context=>worksheet(context,[
  {
    "mistake": {
      "p": "1/4",
      "q": "1/4",
      "test": "same"
    },
    "answer": {
      "p": "1/2",
      "q": "1/4",
      "test": "dependent"
    }
  },
  {
    "mistake": {
      "yes": "1/2",
      "no": "1/2"
    },
    "answer": {
      "yes": 1,
      "no": 0
    }
  },
  {
    "mistake": {
      "single": "1/2",
      "mean": 1,
      "model": "yes"
    },
    "answer": {
      "single": 0,
      "mean": 1,
      "model": "no"
    }
  }
]);
