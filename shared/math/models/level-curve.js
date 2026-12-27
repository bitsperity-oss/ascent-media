import { storage } from "./storage.js";
import { basin } from "./basin.js";

// Flow in l/min, inside height H in dm. Plot in minutes and either cm
// or litres. A rational fill time stays exact up to the display boundary.
export function levelCurve({capacity,rate,H}){
  const tank=storage({capacity,rate});
  if(!(tank.rate.n>0n))throw RangeError("Zulauf prüfen");
  const cap=tank.capacity.number(),end=tank.limit.number();
  const cup=basin("cone",Math.sqrt(3*cap/(Math.PI*H)),H);
  function at(t){
    if(!Number.isFinite(t)||t<0||t>end)throw RangeError("Zeit außerhalb der Füllung");
    const ratio=t/end,s=cup.fill(ratio);
    return {t,u:s.u,cm:s.h*10,litres:cap*ratio};
  }
  // Sample by height to preserve the vertical tangent at the beginning.
  function until(t,count=200){
    const {u}=at(t);
    if(!Number.isSafeInteger(count)||count<1||count>10000)throw RangeError("Auflösung prüfen");
    return Array.from({length:count+1},(_,i)=>{
      const s=cup.level(u*(i/count));
      return [end*s.volume,10*s.h];
    });
  }
  return {cup,cap,end,at,until};
}
