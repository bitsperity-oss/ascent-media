import { worksheet } from "../../tools/math/worksheet.js";

export default options=>worksheet(options,[
  {"answer":{"estimate":36,"real":"check"},"mistake":{"estimate":18,"real":"fits"}},
  {"answer":{"length":370,"case":"small"},"mistake":{"length":37,"case":"large"}},
  {"answer":{"mass":"2 660","remaining":340},"mistake":{"mass":2410,"remaining":590}},
  {"answer":{"hour":15,"minute":15},"mistake":{"hour":14,"minute":75}},
  {"answer":{"price":275,"change":25},"mistake":{"price":275,"change":225}}
]);
