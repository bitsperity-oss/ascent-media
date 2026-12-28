import { worksheet } from "../../tools/math/worksheet.js";

export default options=>worksheet(options,[
  {"answer":{"total":3750,"rest":250},"mistake":{"total":750,"rest":3250}},
  {"answer":{"gross":8,"lost":2,"inlet":6},"mistake":{"gross":4,"lost":6,"inlet":2}},
  {"answer":{"free":"6,25","rest":"2,5"},"mistake":{"free":6,"rest":"2,25"}},
  {"answer":{"gain":"1,5","rest":"0,25","enough":"yes"},"mistake":{"gain":2,"rest":"0,75","enough":"no"}}
]);
