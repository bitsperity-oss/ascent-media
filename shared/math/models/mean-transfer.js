import { statistics } from "./chance.js";

// Equal cross sections make a transferred millimetre worth the same
// in any glass. Plan in units of 1/n to close even a fractional mean
// exactly. A seek only reads a snapshot and cannot transfer twice.
export function meanTransfer(values){
  const n=values.length;
  if(!n||!values.every(v=>Number.isSafeInteger(v)&&v>=0))throw RangeError("Ganze nichtnegative Messwerte wählen");
  const sum=values.reduce((a,b)=>a+b,0);
  if(!Number.isSafeInteger(sum*n))throw RangeError("Messwerte zu groß");
  const differences=values.map(v=>v*n-sum),moves=[];
  let i=0;
  for(let j=0;j<n;j++){
    while(differences[j]<0){
      while(differences[i]<=0)i++;
      const amount=Math.min(-differences[j],differences[i]);
      moves.push({from:i,to:j,amount:amount/n});
      differences[i]-=amount;differences[j]+=amount;
    }
  }
  const stats=statistics(values);
  function at(u){
    if(!(Number.isFinite(u)&&u>=0&&u<=moves.length))throw RangeError("Schritt außerhalb des Ausgleichs");
    const levels=values.slice();
    for(const [k,{from,to,amount}] of moves.entries()){
      const shift=amount*Math.max(0,Math.min(1,u-k));
      levels[from]-=shift;levels[to]+=shift;
    }
    return {levels:u===moves.length?values.map(()=>stats.mean):levels,active:moves[Math.floor(u)]};
  }
  return {...stats,sum,moves,at};
}
