import { Fraction } from "../core/numbers.js";
import { convert } from "../core/units.js";
import { cuboidTank } from "./catchment.js";

// The collector and receiving tube share a volume, not necessarily
// a cross section. Use horizontal inner lengths (cm) for both.
export function rainGauge(tube,opening=tube){
  const q=x=>x instanceof Fraction?x:Fraction.decimal(x);
  const receiver=cuboidTank(...tube),collector=cuboidTank(...opening);
  function height(amount){
    return convert(receiver.level(convert(q(amount),"ml","l")),"cm","mm");
  }
  function reading(depth){
    return convert(collector.level(receiver.volume(convert(q(depth),"mm","cm"))),"cm","mm");
  }
  function amount(rain){
    return convert(collector.volume(convert(q(rain),"mm","cm")),"l","ml");
  }
  return {height,reading,amount};
}
