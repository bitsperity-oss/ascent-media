import { worksheet } from "../../tools/math/worksheet.js";

export default options=>worksheet(options,[
  {"answer":{"dry":["tu","sa"],"missing":"we"},"mistake":{"dry":["tu","we","sa"],"missing":"tu"}},
  {"answer":{"exact":11,"friday":"more"},"mistake":{"exact":21,"friday":"equal"}},
  {"answer":{"edge":21,"how":"strict"},"mistake":{"edge":22,"how":"atleast"}},
  {"answer":{"a":"21,2","b":"27,5","conclusion":"lower"},"mistake":{"a":"21","b":"26","conclusion":"whole"}}
]);
