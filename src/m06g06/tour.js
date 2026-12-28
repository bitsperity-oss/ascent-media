import { worksheet } from "../../tools/math/worksheet.js";

export default options=>worksheet(options,[
  {"answer":{"left":9,"right":18,"rule":"direct"},"mistake":{"left":3,"right":6,"rule":"inv"}},
  {"answer":{"one":8,"two":4,"why":"product"},"mistake":{"one":8,"two":16,"why":"ratio"}},
  {"answer":{"first":15,"other":24,"claim":"add"},"mistake":{"first":15,"other":30,"claim":"all"}},
  {"answer":{"slow":6,"assumption":"fixed"},"mistake":{"slow":4,"assumption":"empty"}}
]);
