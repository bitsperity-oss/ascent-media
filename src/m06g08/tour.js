import { worksheet } from "../../tools/math/worksheet.js";

export default options=>worksheet(options,[
  {"answer":{"way":18,"arrive":50},"mistake":{"way":15,"arrive":72}},
  {"answer":{"walk":40,"whole":60,"first":"m"},"mistake":{"walk":20,"whole":40,"first":"t"}},
  {"answer":{"speed":1,"hour":"3,6","why":"mult"},"mistake":{"speed":"1,5","hour":"5,4","why":"div"}},
  {"answer":{"seconds":720,"part":"1/5","metres":"1,25","km":"4,5"},"mistake":{"seconds":120,"part":"0,12","metres":75,"km":75}}
]);
