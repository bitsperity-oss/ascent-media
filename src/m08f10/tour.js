import { worksheet } from "../../tools/math/worksheet.js";
export default context=>worksheet(context,[
  {
    "mistake": {
      "part": 4,
      "length": "√8",
      "scale": "area"
    },
    "answer": {
      "part": 2,
      "length": "2√2",
      "scale": "side"
    }
  },
  {
    "mistake": {
      "half": "2p/q",
      "type": "even"
    },
    "answer": {
      "half": "p/(2q)",
      "type": "whole"
    }
  },
  {
    "answer": {
      "proof": "Wegen 8=4·2 ist √8=2√2. Aus √8=p/q mit ganzen p und q und q ungleich null folgt √2=p/(2q). Das wäre rational, obwohl √2 irrational ist. √8 muss irrational sein."
    },
    "self": true
  }
]);
