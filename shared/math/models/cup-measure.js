import { Fraction as Q } from "../core/numbers.js";
import { equalParts } from "./equal-parts.js";
import { sharedUnit } from "./shared-unit.js";

// Quotient with a whole number of receivers and quotient with a
// specified measure answer different questions. Never print leftover
// litres as a fraction of a cup without changing the reference unit.
export function distribute([n,d],receivers){
  if(!Number.isSafeInteger(receivers)||receivers<1)throw RangeError("Anzahl der Gläser prüfen");
  const stock=equalParts(n,d).ratio,serving=stock.div(receivers);
  return {stock,receivers,serving};
}
export function measureCups(stock,cup){
  const pair=sharedUnit([stock,cup]);
  const [total,steps]=pair.counts;
  if(!steps)throw RangeError("Ein Gefäß ohne Inhalt kann kein Maß sein");
  const unit=pair.given[1].ratio;
  const quantity=equalParts(total,steps,unit);
  const leftover=new Q(quantity.left,pair.n);
  const fraction=leftover.div(unit);
  const inverse=new Q(unit.d,unit.n);
  return {pair,unit,inverse,total,steps,full:quantity.full,leftover,fraction,
    fills:quantity.ratio,stock:pair.given[0].ratio};
}
