import { worksheet } from "../../tools/math/worksheet.js";
export default context=>worksheet(context,[
  {
    "mistake": {
      "cube": "30",
      "rise": "A/V",
      "change": "0,006",
      "final": 6
    },
    "answer": {
      "cube": "3*10^3",
      "rise": "h=V·A^(-1)",
      "change": "3000/500",
      "final": 10
    }
  },
  {
    "mistake": {
      "capacity": 9000,
      "straight": 6,
      "tip": 6,
      "why": "base"
    },
    "answer": {
      "capacity": "500*18/3",
      "straight": 6,
      "tip": 18,
      "why": "same"
    }
  },
  {
    "mistake": {
      "area": 250,
      "V": "500h",
      "half": 1500
    },
    "answer": {
      "area": 125,
      "V": "3000(h/18)^3",
      "half": 375
    }
  }
]);
