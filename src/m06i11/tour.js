import { worksheet } from "../../tools/math/worksheet.js";

export default options=>worksheet(options,[
  {"answer":{"a":24,"b":24,"why":"h"},"mistake":{"a":24,"b":30,"why":"s"}},
  {"answer":{"one":360,"left":30},"mistake":{"one":720,"left":390}},
  {"answer":{"a":20,"b":22,"more":25},"mistake":{"a":24,"b":20,"more":50}},
  {"answer":{"low":"23,7","high":"24,3","open":"no"},"mistake":{"low":"23,4","high":"24,6","open":"yes"}},
  {"answer":{"extra":5,"letter":"Die gerundeten 4,0 m können mehr als 4 m sein. Für 24,3 m² brauchen wir 364,5 g. Mit fünf Gramm extra aus den 30 g Rest haben wir 365 g und damit sicher genug. Es bleiben 25 g."},"self":true}
]);
