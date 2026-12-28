import { worksheet } from "../../tools/math/worksheet.js";

export default options=>worksheet(options,[
  {"answer":{"which":"less","length":9},"mistake":{"which":"more","length":16}},
  {"answer":{"length":15,"why":"add"},"mistake":{"length":17,"why":"extra"}},
  {"answer":{"same":["a","c","e"]},"mistake":{"same":["a","b"]}},
  {"answer":{"zero":0,"rule":"b"},"mistake":{"zero":12,"rule":"a"}}
]);
