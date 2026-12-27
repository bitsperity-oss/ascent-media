import { Fraction as Q } from "../core/numbers.js";

const q=v=>v instanceof Q?v:Q.decimal(v);
export function productChange(a,b,da,db){
  const [u,v,du,dv]=[a,b,da,db].map(q);
  const old=u.mul(v),now=u.add(du).mul(v.add(dv));
  const parts=[v.mul(du),u.mul(dv),du.mul(dv)];
  const change=now.sub(old);
  function per(step){
    const h=q(step);
    if(!h.n)throw RangeError("Ein Differenzenquotient braucht eine Schrittweite ungleich null.");
    return {parts:parts.map(x=>x.div(h)),total:change.div(h)};
  }
  return {u,v,du,dv,old,now,parts,change,per};
}
