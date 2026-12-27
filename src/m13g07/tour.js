import { worksheet } from "../../tools/math/worksheet.js";
export default context=>worksheet(context,[
  {
    "mistake": {
      "paths": 11,
      "missing": "fewer"
    },
    "answer": {
      "paths": "2^10",
      "missing": "all"
    }
  },
  {
    "mistake": {
      "nine": "1/1024",
      "ten": "10/1024",
      "both": "10/1024",
      "truth": "high"
    },
    "answer": {
      "nine": "5/512",
      "ten": "1/(2^10)",
      "both": "11/1024",
      "truth": "null"
    }
  },
  {
    "mistake": {
      "level": "both",
      "limit": 9
    },
    "answer": {
      "level": "one",
      "limit": 10
    }
  }
]);
