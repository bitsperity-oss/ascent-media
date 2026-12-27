import { clamp,ease,mix } from "../core/numbers.js";

// Cache a continuous distribution as weighted light points for one
// crossing. Radius-squared encodes the remaining fractional weight.
// The two directions are computed independently from the previous evening.
export function lightPassage(step,{unit=5}={}){
  if(!(unit>0&&Number.isFinite(unit)))throw RangeError("Lichteinheit prüfen");
  const lights=[];
  const point=(side,i)=>{
    const a=2.39996323*i+.41*side,r=Math.sqrt((i+.5)/60);
    return [183+side*394+137*r*Math.cos(a),217+95*r*Math.sin(a)];
  };
  const counts=[0,0],arrive=[0,0];
  for(const [side,dest] of [[0,0],[1,1],[0,1],[1,0]]){
    const value=step.flow[dest][side].number()/unit,n=Math.ceil(value);
    if(!(n>=0&&n<=250))throw RangeError("Lichtmenge prüfen");
    for(let i=0;i<n;i++){
      const weight=Math.min(1,value-i);
      const a=point(side,counts[side]++),b=point(dest,arrive[dest]++);
      const moving=side!==dest,phase=2.394*i+.54*side;
      const delay=moving?.18*i/n:0;
      function at(u){
        const t=moving?ease(clamp((u-delay)/.82)):ease(clamp(u));
        const arc=Math.sin(t*Math.PI),v=arc**2;
        const x=mix(a[0],b[0],t)+arc*5*Math.sin(phase+t*6);
        const middle=side===0?122:263;
        const y=mix(mix(a[1],b[1],t),middle+16*Math.sin(phase+t*7),moving?v:0);
        return {x,y,t,weight,phase,moving,side,dest};
      }
      lights.push({side,dest,weight,at});
    }
  }
  // The numeric band depends on weights, never on a rounded point count.
  function sample(u){
    const spots=lights.map(s=>s.at(u));
    let a=0,b=0;
    for(const s of spots){
      const v=unit*s.weight;
      if(s.side===0)a+=v*(1-s.t);else b+=v*(1-s.t);
      if(s.dest===0)a+=v*s.t;else b+=v*s.t;
    }
    return {spots,a,b};
  }
  return {lights,sample,step};
}
