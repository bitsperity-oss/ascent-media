import { worksheet } from "../../tools/math/worksheet.js";
export default context=>worksheet(context,[
  {
    "mistake": {
      "q": "double",
      "one": 10,
      "both": 5
    },
    "answer": {
      "q": "together",
      "one": 10,
      "both": "30/5"
    }
  },
  {
    "mistake": {
      "water": 30,
      "gap": 0
    },
    "answer": {
      "water": "5*5",
      "gap": 5
    }
  },
  {
    "answer": {
      "why": "Für 5 Minuten wären 30/5 = 6 l/min nötig. Die beiden liefern 5 l/min, also nach 6 Minuten schließen. Zu dritt muss man neu messen."
    },
    "self": true
  }
]);
