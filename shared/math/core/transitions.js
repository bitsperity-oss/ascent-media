import { clamp,ease,mix } from "./numbers.js";

// A target can change in mid-flight. Always start the next transition from the
// current sample, never the previous target. Use one key per independent quantity.
export function transitions(initial){
  const keys=Object.keys(initial);
  if(!keys.length||keys.some(k=>!Number.isFinite(initial[k])))throw new RangeError("Anfangswerte prüfen");
  const parts=new Map(keys.map(k=>[k,{start:0,end:0,a:initial[k],b:initial[k]}]));
  function sample(t,reduced=false){
    const value={};
    let moving=false;
    for(const [k,{start,end,a,b}] of parts){
      if(reduced||t>=end||end===start||a===b)value[k]=b;
      else {
        value[k]=mix(a,b,ease(clamp((t-start)/(end-start))));
        moving=true;
      }
    }
    return {value,moving};
  }
  function change(key,target,t,duration){
    if(!parts.has(key)||![target,t,duration].every(Number.isFinite)||duration<0)
      throw new RangeError("Ziel, Zeit oder Dauer prüfen");
    const a=sample(t).value[key];
    parts.set(key,{start:t,end:t+duration,a,b:target});
  }
  return {sample,change};
}
