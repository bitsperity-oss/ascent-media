import { period } from "./groups.js";

// Mark j on a scale of d parts is present exactly when j*N/d is
// integral. The first inner mark forces divisibility by d.
export function alignedGrid(a,b,n){
  if(![a,b,n].every(x=>Number.isSafeInteger(x)&&x>=1&&x<=240))
    throw RangeError("Unterteilung zwischen eins und 240 wählen");
  function row(d){
    const marks=Array.from({length:d+1},(_,j)=>{
      const tick=j*n;
      return {j,ratio:j/d,hit:tick%d===0,index:tick%d===0?tick/d:null};
    });
    return {d,marks,all:marks.every(m=>m.hit)};
  }
  const first=row(a),second=row(b),least=period(a,b);
  return {first,second,least,n,fits:first.all&&second.all};
}
