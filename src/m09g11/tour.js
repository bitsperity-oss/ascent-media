import { worksheet } from "../../tools/math/worksheet.js";
export default context=>worksheet(context,[
  {
    "mistake": {
      "parts": [
        "wall",
        "roof"
      ],
      "height": 11
    },
    "answer": {
      "parts": [
        "floor",
        "wall",
        "roof"
      ],
      "height": 8
    }
  },
  {
    "mistake": {
      "c": "45π",
      "d": "36π",
      "v": "81π",
      "join": "disc"
    },
    "answer": {
      "c": "45π",
      "d": "18pi",
      "v": "63π",
      "join": "none"
    }
  },
  {
    "mistake": {
      "wall": "30π",
      "roof": "27π",
      "total": "75π"
    },
    "answer": {
      "wall": "30π",
      "roof": "18π",
      "total": "57π"
    }
  },
  {
    "mistake": {
      "coat": "57π",
      "count": 15,
      "limit": "more"
    },
    "answer": {
      "coat": "48π",
      "count": 16,
      "limit": "rough"
    }
  }
]);
