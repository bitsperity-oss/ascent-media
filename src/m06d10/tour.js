import { worksheet } from "../../tools/math/worksheet.js";

export default options=>worksheet(options,[
  {"answer":{"one":3,"coat":"1/4"},"mistake":{"one":5,"coat":"3/5"}},
  {"answer":{"area":15,"all":"5/4","need":"1/2"},"mistake":{"area":6,"all":"3/4","need":"5/4"}},
  {"answer":{"lack":"3/8","buy":2,"extra":"1/8"},"mistake":{"lack":"1/2","buy":1,"extra":"1/4"}},
  {"answer":{"decision":"exact","why":"Die 5/8 Liter reichen für 4/8 Liter und 1/8 Liter zusätzlich genau. Ich hatte für alle Felder gleichen Verbrauch pro Quadratmeter angenommen. Das letzte ist aber rauer und saugt mehr."},"self":true}
]);
