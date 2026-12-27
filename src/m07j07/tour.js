import { worksheet } from "../../tools/math/worksheet.js";
export default context=>worksheet(context,[
  {
    "mistake": {
      "claim": "no"
    },
    "answer": {
      "claim": "local"
    }
  },
  {
    "answer": {
      "plan": [
        "same",
        "parallel",
        "log"
      ]
    }
  },
  {
    "answer": {
      "use": "Bleibt die Bank an dieser Stelle bei Regen trocken? Die Schale erfasst Wasser an ihrem Platz. Ohne Messung daneben weiß ich nicht, ob es draußen geregnet hat."
    },
    "self": true
  }
]);
