import { monomials } from "../core/formula.js";
import { Fraction as Q } from "../core/numbers.js";
// A recurrence over positive values can divide by the previous row.
// Neither matching the initial value nor a few numerical samples suffice.
const read=s=>monomials(s,{symbols:["x"],nonzero:["x"]});
const key=terms=>terms.map(([[k],q])=>k+":"+q).sort().join("|");
export function positiveRule(raw){
  const terms=read(raw);
  return {
    next(x){
      if(x.n<=0n)throw new RangeError("Die Vorgängerzelle muss eine positive Zahl enthalten.");
      const sum=terms.reduce((s,[[k],q])=>{
        let a=q;
        for(let i=0;i<Math.abs(k);i++)a=k<0?a.div(x):a.mul(x);
        return s.add(a);
      },new Q(0));
      if(sum.n<=0n)throw new RangeError("Prüfe die Formel. Die neue Länge muss positiv sein.");
      return sum;
    },
    matches:expected=>key(terms)===key(read(expected))
  };
}
