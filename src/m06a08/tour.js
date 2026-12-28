import { worksheet } from "../../tools/math/worksheet.js";

export default options=>worksheet(options,[
  {"answer":{"count":19,"why":"wall"},"mistake":{"count":24,"why":"open"}},
  {"answer":{"plain":19,"round":27},"mistake":{"plain":27,"round":27}},
  {"answer":{"ways":["left","top"]},"mistake":{"ways":["left","apart"]}},
  {"answer":{"more":91,"proof":"Der erste Stab steht links. Jedes Beet braucht dann zwei waagrechte Stäbe und einen rechts. Also 1 + 30 · 3 = 91."},"mistake":{"more":120,"proof":"Vier Stäbe pro Beet."},"self":true}
]);
