import { readParametric } from "./line-family.js";
import { rational } from "../models/triple.js";

// If the target is reachable and the kernel has dimension one,
// one particular solution plus any nonzero kernel vector spans the
// ENTIRE fibre. Check that theorem, not one preferred parameter.
export function preimageLine(id,label,map,goal,{variable="t",start,direction,...props}={}){
  const y=goal.map(rational);
  const fibre=map.preimage(y);
  if(fibre.kind!=="family"||fibre.basis.length!==1)throw RangeError("Das Urbild muss eine Gerade sein.");
  const placeholder=Array.from({length:map.domain},(_,i)=>(map.domain<=3?"xyz"[i]:"x"+(i+1))+"("+variable+")").join(" | ");
  return {id,label,type:"line",placeholder,...props,check(text){
    const {A,u}=readParametric(text,map.domain,variable);
    if(!map.apply(A).every((x,j)=>x.equals(y[j])))return start??"Teste zuerst den Punkt bei "+variable+" = 0. Sein Bild muss das Ziel sein.";
    if(!u.some(x=>x.n))return "Ein einzelner Treffer genügt nicht. Der Parameter muss die Eingabe tatsächlich verändern.";
    if(map.apply(u).some(x=>x.n))return direction??"Der Anfang stimmt. Dein Schritt verändert das Bild noch. Suche eine Richtung im Kern.";
    return true;
  }};
}
