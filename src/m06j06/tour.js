import { worksheet } from "../../tools/math/worksheet.js";

export default options=>worksheet(options,[
  {"answer":{"wrap":"rect","length":"4*pi"},"mistake":{"wrap":"disc","length":"2π"}},
  {"answer":{"count":3,"length":12},"mistake":{"count":2,"length":24}},
  {"answer":{"other":"no","band":"tri"},"mistake":{"other":"yes","band":"all"}},
  {"answer":{"wrap":"sector","arc":"2·2π"},"mistake":{"wrap":"tri","arc":"2π"}},
  {"answer":{"why":"approx"},"mistake":{"why":"circle"}}
]);
