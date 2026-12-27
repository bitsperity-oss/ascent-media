import { Fraction as Q } from "../core/numbers.js";
import { inverseTail } from "./limits.js";

const exact=x=>x instanceof Q?x:Q.decimal(x);
const absolute=x=>x.n<0n?x.mul(-1):x;

// Right minus left telescopes on a uniform partition. The endpoints
// give an enclosure only after the author establishes monotonicity.
export function rimGap(duration,start,end){
  const d=exact(duration);
  if(d.n<=0n)throw RangeError("Positive Dauer erwartet");
  const scale=d.mul(exact(end).sub(exact(start)));
  function difference(n){
    const count=Q.from(n);
    if(count.d!==1n||count.n<1n)throw RangeError("Positive ganze Streifenzahl erwartet");
    return scale.div(count);
  }
  return {scale,difference,firstBelow:epsilon=>inverseTail(scale,exact(epsilon))};
}

export function endpointSums(f,a,b,n){
  if(!Number.isInteger(n)||n<1||n>4096)throw RangeError("Teilung prüfen");
  const left=exact(a),duration=exact(b).sub(left);
  if(duration.n<=0n)throw RangeError("Aufsteigende Grenzen erwartet");
  const dx=duration.div(n);
  const samples=Array.from({length:n+1},(_,i)=>{
    const x=left.add(dx.mul(i));return {x,y:exact(f(x))};
  });
  const ends=side=>{
    let total=new Q(0);
    const cells=Array.from({length:n},(_,i)=>{
      const {x,y}=samples[i+side],amount=dx.mul(y),prior=total;
      total=total.add(amount);
      return {i,a:samples[i].x,b:samples[i+1].x,x,height:y,dx,amount,prior};
    });
    return {cells,total};
  };
  const L=ends(0),R=ends(1),difference=R.total.sub(L.total);
  return {n,dx,samples,left:L,right:R,difference,gap:absolute(difference)};
}

export function drawCells({cells}){
  return cells.map(c=>Object.fromEntries(Object.entries(c).map(([k,q])=>[k,k==="i"?q:q.number()])));
}
