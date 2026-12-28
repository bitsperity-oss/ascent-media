import {Fraction} from "../core/numbers.js";
import {catchment} from "./catchment.js";
import {eventLevel} from "./daily-rain.js";

const q=x=>x instanceof Fraction?x:Fraction.decimal(x);
const zero=q(0);

// One event. Only rain can enter, there are no withdrawals, and water
// leaving the tank at the rim is collected separately when measured.
// No observation and a measured zero are different evidence. Do not
// "repair" a contradictory observation by inventing negative losses.
export function rainEvidence({area,depth,initial,capacity,end,spill=null}){
  const before=q(initial),limit=q(capacity),after=q(end);
  if(q(area).n<=0n||limit.n<=0n||after.sub(before).n<0n||limit.sub(after).n<0n)
    throw RangeError("Fläche, Anfang, Ende und Größe der Tonne prüfen.");
  const {gross}=catchment({area,depth,capacity:limit,initial:before});
  const rise=after.sub(before),full=limit.equals(after);
  const measured=spill===null?null:q(spill);
  if(measured&&(measured.n<0n||(!full&&measured.n>0n)))throw RangeError("Überlauf ohne volle Tonne oder negative Menge.");
  const seen=rise.add(measured??zero);
  const rest=gross.sub(seen);
  const contradiction=rest.n<0n;
  const open=full&&measured===null&&rest.n>0n;
  // An exact gap between gross and inlet still cannot localise
  // the missing water. A gutter could hold it until much later.
  const ranges=contradiction?null:{
    intake:[seen,open?gross:seen],
    pending:[open?zero:rest,rest],
    runoff:[measured??zero,open?rest:measured??zero]
  };
  return {area:q(area),depth:q(depth),before,limit,after,full,rise,gross,measured,seen,rest,contradiction,open,ranges};
}

// The old stock stays in the tank throughout. Displaced water can
// only cross the rim after all empty space has been filled. Time is the
// fraction already delivered, not a sensor for the speed of rainfall.
export function observeRain(measurement,inlet,t){
  const {before,limit}=measurement,quantity=q(inlet);
  if(quantity.n<0n)throw RangeError("Zulauf prüfen.");
  const {litres,overflow}=eventLevel({start:before,type:"rain",request:quantity},limit,t);
  return {level:litres,runoff:overflow};
}
