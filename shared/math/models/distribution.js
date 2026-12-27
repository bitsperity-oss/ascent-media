import { Fraction as Q } from "../core/numbers.js";

const number=x=>x instanceof Q?x:Q.decimal(x);
const total=rows=>rows.reduce((a,b)=>a.add(b),new Q(0));

// Finite distributions with rational atoms. Equal outcomes are collected
// before computing the central moments. Zero masses can be shown as gaps.
export function distribution(values,weights,{counts=false}={}){
  if(!values.length||values.length!==weights.length)throw RangeError("Zu jedem Wert gehört ein Gewicht.");
  const xs=values.map(number),ws=weights.map(number);
  if(ws.some(x=>x.n<0n))throw RangeError("Gewichte dürfen nicht negativ sein.");
  const sum=total(ws);
  if(sum.n===0n||!counts&&!sum.equals(1))
    throw RangeError(counts?"Mindestens ein Gewicht auflegen.":"Die Wahrscheinlichkeiten müssen zusammen eins ergeben.");
  const byValue=new Map();
  for(let i=0;i<xs.length;i++){
    const x=xs[i],key=String(x);
    const atom=byValue.get(key)??{x,p:new Q(0)};
    atom.p=atom.p.add(ws[i].div(sum));
    byValue.set(key,atom);
  }
  const atoms=[...byValue.values()].sort((a,b)=>{
    const d=a.x.sub(b.x).n;
    return d===0n?0:d>0n?1:-1;
  });
  const expect=f=>total(atoms.map(({x,p})=>p.mul(f(x))));
  const mean=expect(x=>x);
  const variance=expect(x=>x.sub(mean).mul(x.sub(mean)));
  const probability=test=>total(atoms.filter(({x})=>test(x)).map(v=>v.p));
  const map=f=>distribution(atoms.map(({x})=>f(x)),atoms.map(({p})=>p));
  return {atoms,probability,mean,variance,sd:Math.sqrt(variance.number()),expect,map};
}

export function twoTrials(p){
  const success=number(p);
  if(success.n<0n||success.n>success.d)throw RangeError("Erfolgswahrscheinlichkeit außerhalb von null bis eins.");
  const failure=new Q(1).sub(success);
  const rows=[0,1].flatMap(a=>[0,1].map(b=>({
    a,b,x:a+b,p:(a?success:failure).mul(b?success:failure)
  })));
  const law=distribution(rows.map(r=>r.x),rows.map(r=>r.p));
  return {rows,law};
}
