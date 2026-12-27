import { argument } from "../../tools/math/argument.js";
import { nextCase } from "../../tools/math/next-case.js";

export default nextCase(ctx=>argument(ctx,{bad:"endpoints",reason:/Randhöhen/,order:["sum","mean","bound","finish"],
  free:"Für h ≠ 0 teile ich das Integral von x nach x+h durch h. Ist h negativ, kehre ich die Grenzen um und teile durch −h. Dann liegt die mittlere Höhe zwischen den Extrema des ganzen Streifens. Stetigkeit und Einschließung ergeben für h → 0 den Grenzwert x² und damit F′(x) = x²."}),
  {mistake:{low:1,high:1,part:"plus",rate:"(x-1)^2"},answer:{low:0,high:1,part:"minus",rate:"-x²+2x-1"}});
