import { worksheet } from "../../tools/math/worksheet.js";
export default context=>worksheet(context,[
  {
    "mistake": {
      "a": "1-0,038416",
      "b": "-0,8",
      "c": "0,8"
    },
    "answer": {
      "a": "1+1,96^2/100",
      "b": "-1,6-0,038416",
      "c": "0,8*0,8"
    }
  },
  {
    "mistake": {
      "left": "0,7216",
      "right": "0,8784",
      "part": "open"
    },
    "answer": {
      "left": "(1,638416-sqrt(0,026062029056))/2,076832",
      "right": "0,8666",
      "part": "closed"
    }
  },
  {
    "mistake": {
      "n": 100,
      "h": 80,
      "why": "Alle Pflanzen sind verschieden."
    },
    "answer": {
      "n": 10,
      "h": "8/10",
      "why": "10Y/100 ist Y/10 bei zehn unabhängigen Schalen. Deshalb gilt p(1-p)/10 und die Streuung ist um den Faktor √10 größer. 100 unabhängige Samen würden zu enge Grenzen liefern. Bei zehn Gruppen kann die Normalnäherung zu grob sein."
    },
    "self": true
  }
]);
