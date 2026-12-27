import { worksheet } from "../../tools/math/worksheet.js";
export default context=>worksheet(context,[
  {
    "mistake": {
      "model": "mean",
      "ind": "add"
    },
    "answer": {
      "model": "miss",
      "ind": "times"
    }
  },
  {
    "mistake": {
      "edge": "13,43",
      "sign": "less",
      "n": 13
    },
    "answer": {
      "edge": "ln(0,05)/ln(0,8)",
      "sign": "more",
      "n": 14
    }
  },
  {
    "mistake": {
      "root": "other",
      "bound": "0,74113",
      "buy": 25
    },
    "answer": {
      "root": "good",
      "bound": "1-0,05^(1/10)",
      "buy": 26
    }
  },
  {
    "mistake": {
      "cap": 95
    },
    "answer": {
      "cap": 90,
      "advice": "Geschützt 14 bei 20 % oder zehn bei 26 %, ohne Garantie. Draußen verhindert Frost jeden Erfolg gemeinsam, also sind schon 95 % unerreichbar."
    },
    "self": true
  }
]);
