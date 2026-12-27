import { monomials } from "../core/formula.js";
import { OutsideGrammar } from "../core/expression.js";
import { Fraction } from "../core/numbers.js";
import { number } from "./answer.js";

// An affine integer family (u + v k)π denotes a set, not a sequence.
// Reversing the step or shifting the origin by whole steps is immaterial.
export function piFamily(raw){
  const source=raw.trim().replace(/^x\s*=\s*/,"").replace(/pi/gi,"π");
  const terms=monomials(source,{symbols:["π","k"],nonzero:["π"]});
  let offset=new Fraction(0),step=new Fraction(0);
  for(const [[a,b],n] of terms){
    if(a!==1||(b!==0&&b!==1))throw new OutsideGrammar("Schreibe die x-Werte als Vielfache von π mit einem linearen Term in k. Verwende etwa (2k + 1)*pi/3.");
    if(b)step=n.n<0n?n.mul(-1):n;
    else offset=n;
  }
  return {offset,step};
}
export function piSeries(id,label,expected,{spacing,origin}={}){
  const wanted=piFamily(expected);
  if(!wanted.step.n)throw Error("Abstand zwischen zwei Werten fehlt");
  return number(id,label,null,{check:raw=>{
    const f=piFamily(raw);
    if(!f.step.n)return "Ein einzelner Wert reicht hier nicht. Ergänze einen Term mit k für alle ganzen Zahlen.";
    if(!wanted.step.equals(f.step))return spacing??"Prüfe den Abstand zwischen zwei aufeinanderfolgenden Stellen.";
    return wanted.offset.sub(f.offset).div(wanted.step).d===1n||
      (origin??"Der Abstand stimmt. Prüfe, ob dein Wert bei k = 0 dazugehört.");
  }});
}
