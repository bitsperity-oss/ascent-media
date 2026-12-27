import { clamp } from "../core/numbers.js";
// A circular vessel, tip down for "cone". All lengths use the same unit.
// The ratio of volumes depends only on the ratio of heights.
export function vessel(kind, radius, height) {
  if(!["cone","cylinder"].includes(kind) || !(radius>0) || !(height>0)) throw new RangeError("Ungültiges Gefäß");
  const exponent=kind==="cone" ? 3 : 1;
  const capacity=Math.PI*radius**2*height/exponent;
  return {
    kind, radius, height, capacity,
    section:h=>radius*(exponent===1 ? 1 : clamp(h/height)),
    volume:h=>capacity*clamp(h/height)**exponent,
    level:v=>height*clamp(v/capacity)**(1/exponent),
  };
}

// A day's inflow q(t)=a-t. Integrate exactly on either side of the change of sign.
// Clipping only the final value would let water already lost return to the tank.
export function reservoir(t,initial,a,capacity=Infinity){
  if(t<0||a<0||capacity<0||initial<0||initial>capacity) throw new RangeError("Unmögliche Anfangsbedingungen");
  const peak=Math.min(t,a);
  const added=peak*(a-peak/2);
  const lost=Math.max(0,initial+added-capacity);
  const available=initial+added-lost;
  const requested=(t-peak)**2/2;
  const removed=Math.min(available,requested);
  return {volume:available-removed, added,lost,removed,missing:requested-removed};
}
