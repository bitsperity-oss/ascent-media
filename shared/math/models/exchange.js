import { rational } from "./triple.js";
import { imageOf,matrixPower } from "./rational-matrix.js";

const one=rational(1);
function share(q){
  const p=rational(q);
  if(p.n<0n||p.n>p.d)throw RangeError("Wechselanteil zwischen 0 und 1 wählen");
  return p;
}
function state(v){
  if(v.length!==2)throw RangeError("Zwei Bestände erforderlich");
  const q=v.map(rational);
  if(q.some(x=>x.n<0n))throw RangeError("Bestände dürfen nicht negativ sein");
  return q;
}

// Columns are sources. Both flows use the pre-transition state, even
// when the two individual fluxes are nonzero and the net change vanishes.
export function exchange(p,q){
  const out=share(p),back=share(q),move=out.add(back);
  const M=[[one.sub(out),back],[out,one.sub(back)]];
  const factor=one.sub(move);
  const after=(v,n=1)=>imageOf(matrixPower(M,n),state(v));
  function step(before){
    const from=state(before);
    const flow=M.map(row=>row.map((s,i)=>s.mul(from[i])));
    const to=flow.map(([a,b])=>a.add(b));
    return {from,to,flow,p:out,q:back};
  }
  function stationary(total){
    const T=rational(total);
    if(T.n<0n)throw RangeError("Gesamtbestand prüfen");
    if(!T.n)return [T,T];
    return move.n?[T.mul(back).div(move),T.mul(out).div(move)]:null;
  }
  const alternating=move.equals(2);
  return {M,out,back,step,after,factor,stationary,alternating};
}
