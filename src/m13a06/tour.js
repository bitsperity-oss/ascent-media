import { argument } from "../../tools/math/argument.js";
import { nextCase } from "../../tools/math/next-case.js";

export default nextCase(ctx=>argument(ctx,{bad:"sample",reason:/Stichproben/,order:["define","slope","min","finish"],
  free:"R(x) = eˣ − 1 − x fällt wegen R′ = eˣ − 1 links von null streng und steigt rechts streng. R(0) = 0 ist das globale Minimum. Also nirgends zu hoch und nur dort gleich."}),
  {mistake:{line:"1+x",z:"-x",low:-1,why:"none"},answer:{line:"1*x",z:"(1+x)-1",low:0,why:"min"}});
