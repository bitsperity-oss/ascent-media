import { Fraction } from "../core/numbers.js";
const q=v=>v instanceof Fraction?v:Fraction.decimal(v);

// Stock in litres, constant signed flow in l/min, inside area in dm².
// A drain stops once empty. Incoming surplus is conserved as spill.
export function storage({initial=0,rate,capacity,area=null}){
  const v=q(initial),r=q(rate),cap=q(capacity),g=area==null?null:q(area);
  if(cap.n<=0n||v.n<0n||v.sub(cap).n>0n||(g&&g.n<=0n))throw RangeError("Fassmaße prüfen");
  const limit=r.n===0n?null:(r.n>0n?cap.sub(v):q(0).sub(v)).div(r);
  function at(time){
    const t=q(time);
    if(t.n<0n)throw RangeError("Zeit vor dem Start");
    const amount=v.add(r.mul(t));
    const spill=amount.sub(cap).n>0n?amount.sub(cap):q(0);
    const stock=amount.n<0n?q(0):amount.sub(spill);
    const level=g?stock.div(g).mul(10):null;
    return {t,stock,level,spill,change:stock.sub(v)};
  }
  function when(volume){
    const target=q(volume);
    if(target.n<0n||target.sub(cap).n>0n)return null;
    if(v.equals(target))return q(0);
    if(!r.n)return null;
    const time=target.sub(v).div(r);
    return time.n<0n?null:time;
  }
  function knots(end){
    const t=q(end);
    if(t.n<=0n)throw RangeError("Messdauer muss positiv sein");
    const inner=limit&&limit.n>0n&&limit.sub(t).n<0n;
    return [at(0),...inner?[at(limit)]:[],at(t)];
  }
  return {initial:v,rate:r,capacity:cap,area:g,limit,at,when,knots};
}
