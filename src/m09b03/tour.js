import { worksheet } from "../../tools/math/worksheet.js";
export default context=>worksheet(context,[
  {
    "mistake": {
      "opp": "base",
      "adj": "side"
    },
    "answer": {
      "opp": "height",
      "adj": "base"
    }
  },
  {
    "mistake": {
      "opp": "height",
      "adj": "base"
    },
    "answer": {
      "opp": "base",
      "adj": "height"
    }
  },
  {
    "mistake": {
      "sa": "3/4",
      "ca": ".8",
      "sb": "3/5",
      "cb": "4/5"
    },
    "answer": {
      "sa": "3/5",
      "ca": "0,8",
      "sb": "4/5",
      "cb": "0,6"
    }
  }
]);
