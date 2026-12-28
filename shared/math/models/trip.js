import { Fraction as Q } from "../core/numbers.js";

// Piecewise constant speeds with exact durations. A rest is its own
// leg with speed zero. Waiting at the destination is outside the trip.
export function trip(legs){
  if(!legs.length)throw RangeError("Mindestens einen Wegabschnitt angeben");
  let time=new Q(0),distance=new Q(0),moving=new Q(0);
  const road=legs.map(([t,v])=>{
    const duration=Q.from(t),speed=Q.from(v);
    if(duration.n<=0n||speed.n<0n)throw RangeError("Dauer und Tempo des Abschnitts prüfen");
    const start=time,from=distance;
    time=time.add(duration);
    distance=distance.add(duration.mul(speed));
    if(speed.n)moving=moving.add(duration);
    return {start,from,end:time,speed};
  });
  const average=distance.div(time);
  return {time,distance,moving,average,kph:average.mul(new Q(18,5)),at(seconds){
    if(!(Number.isFinite(seconds)&&seconds>=0))throw RangeError("Zeitpunkt der Reise prüfen");
    const leg=road.find(s=>seconds<s.end.number());
    if(!leg)return {place:distance.number(),state:"arrived"};
    const place=leg.from.number()+leg.speed.number()*(seconds-leg.start.number());
    return {place,state:leg.speed.n?"moving":"resting"};
  }};
}
