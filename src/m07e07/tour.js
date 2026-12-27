import { worksheet } from "../../tools/math/worksheet.js";
export default context=>worksheet(context,[
  {
    "mistake": {
      "extra": 10,
      "pp": 25
    },
    "answer": {
      "extra": 10,
      "pp": 10
    }
  },
  {
    "mistake": {
      "basis": "new",
      "rate": 20
    },
    "answer": {
      "basis": "old",
      "rate": "10/40*100"
    }
  },
  {
    "mistake": {
      "drop": 25,
      "titles": "Vergleich"
    },
    "answer": {
      "drop": 20,
      "titles": "Keimquote um 10 Prozentpunkte gestiegen. Sie liegt 25 % über der früheren Quote von 40 %. Rückweg 10/50 = ein Fünftel."
    },
    "self": true
  }
]);
