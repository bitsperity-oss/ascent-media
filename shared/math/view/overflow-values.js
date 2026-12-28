import { readout } from "./readout.js";

// Geometry is sampled many times along a curve. Do exact arithmetic
// only for the one time selected on the decimal scale. A root between
// clock ticks is a separate event and may have an irrational rate.
export function overflowValues(run,t){
  const values=t===run.first?{volume:run.C,lost:0,free:run.C,q:run.at(t).q}:
    t===Math.round(100*t)/100?run.exact(t):run.at(t);
  const litres=x=>readout(x,2,{unit:"l"});
  return {volume:litres(values.volume),lost:litres(values.lost),free:litres(values.free),
    rate:readout(values.q,2,{unit:"l/min"})};
}
