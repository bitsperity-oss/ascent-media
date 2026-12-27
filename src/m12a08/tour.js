import { worksheet } from "../../tools/math/worksheet.js";
export default context=>worksheet(context,[
  {
    "mistake": {
      "q": ".7",
      "loss": 30
    },
    "answer": {
      "q": "e^(-0,3)",
      "loss": "25,92"
    }
  },
  {
    "mistake": {
      "log": "b",
      "time": "-2,92"
    },
    "answer": {
      "log": "a",
      "time": "ln(12/5)/0.3"
    }
  },
  {
    "mistake": {
      "probe": 5,
      "above": 174,
      "below": 175,
      "test": "bad"
    },
    "answer": {
      "probe": "12*exp(-0.3*2.92)",
      "above": 175,
      "below": 176,
      "test": "ok"
    }
  }
]);
