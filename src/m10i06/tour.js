import { worksheet } from "../../tools/math/worksheet.js";
export default context=>worksheet(context,[
  {
    "mistake": {
      "lots": "first",
      "control": "bare",
      "repeat": "flowers"
    },
    "answer": {
      "lots": "random",
      "control": "mesh",
      "repeat": "many"
    }
  },
  {
    "mistake": {
      "in": 18,
      "out": 20,
      "diff": -2,
      "scope": "total"
    },
    "answer": {
      "in": "18/30*100",
      "out": "20/50*100",
      "diff": 20,
      "scope": "one"
    }
  },
  {
    "answer": {
      "plan": "Vorab gleich entwickelte Blüten markieren und zwei Wochen beobachten. Zwölf getrennte Käfigpaare mit gleichem Netz und gleicher Pflege. Je Paar Zugang auslosen, sonst keine Bestäuber. Für beide Käfige Fruchtansatz durch anfangs markierte Blüten teilen. Alle Paardifferenzen und ihre Streuung für diese Sorte prüfen."
    },
    "self": true
  }
]);
