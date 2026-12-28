// One boat, whole equal packages and a fixed duration per crossing.
// At the instant of docking all cargo has reached the bank. Loading,
// travel and unloading together consume the given number of minutes.
export function cargoCrossings(count,each,limit,minutes){
  if(![count,each,limit,minutes].every(n=>Number.isSafeInteger(n)&&n>=1)||
    each>limit||!Number.isSafeInteger(each*count))throw RangeError("Ladung prüfen");
  const capacity=Math.floor(limit/each);
  const trips=Math.ceil(count/capacity),legs=2*trips-1;
  const duration=legs*minutes;
  if(!Number.isSafeInteger(duration))throw RangeError("Fahrzeit prüfen");
  function at(t){
    if(!(t>=0&&t<=duration))throw RangeError("Zeitpunkt außerhalb des Plans");
    const leg=Math.floor(t/minutes),back=leg%2===1,done=t===duration;
    const passed=Math.floor((leg+1)/2);
    const delivered=done?count:passed*capacity;
    const aboard=back?0:Math.min(count-delivered,capacity);
    const u=(t-leg*minutes)/minutes;
    return {aboard,waiting:count-delivered-aboard,delivered,
      position:back?1-u:u,back:back&&!done,done};
  }
  return {count,each,limit,minutes,total:count*each,capacity,trips,legs,duration,at};
}
