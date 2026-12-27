import { monomials } from "../core/formula.js";
import { Fraction as Q } from "../core/numbers.js";
import { spacePlane } from "../models/space-plane.js";
import { multiple } from "../models/triple.js";
import { tripleField } from "./triple.js";

// Parse the two sides independently. A missing bracket cannot span the
// equals sign. Collect after subtraction to allow cancelling expressions.
export function readPlane(text){
  const sides=text.split("=").map(s=>s.trim());
  if(sides.length!==2||sides.some(s=>!s))throw SyntaxError("Schreibe eine Gleichung mit genau einem Gleichheitszeichen.");
  const parts=new Map(),symbols=["x","y","z"],zero=new Q(0);
  for(const [i,s] of sides.entries())for(const [powers,value] of monomials(s,{symbols})){
    const k=powers.join(",");
    parts.set(k,(parts.get(k)??zero).add(value.mul(i?-1:1)));
  }
  const names=["1,0,0","0,1,0","0,0,1","0,0,0"];
  for(const [key,q] of parts)if(q.n&&!names.includes(key))throw SyntaxError("Nach dem Vereinfachen dürfen x, y und z nur linear vorkommen.");
  const row=names.map((k,i)=>(parts.get(k)??zero).mul(i===3?-1:1));
  if(!row.slice(0,3).some(q=>q.n))throw SyntaxError(row[3].n?
    "Die Gleichung ist ein Widerspruch. Prüfe, welche Koordinaten verschwunden sind.":
    "Die Gleichung gilt für den ganzen Raum. Eine Ebene braucht eine Normale ungleich null.");
  return spacePlane(row);
}

export function planeEquation(id,label,E,{direction,level,...options}={}){
  return {type:"plane",id,label,placeholder:"ax + by + cz = d",...options,check(text){
    const F=readPlane(text),k=multiple(E.n,F.n);
    if(k===null)return direction??"Prüfe die Normalenrichtung. Die drei Koeffizienten müssen im richtigen Verhältnis stehen.";
    return E.d.mul(k).equals(F.d)||(level??"Deine Ebene ist echt parallel. Setze einen bekannten Punkt ein und skaliere die rechte Seite mit.");
  }};
}

export function normalField(id,label,E,{direction,...options}={}){
  return tripleField(id,label,null,{...options,check(v){
    if(!v.some(q=>q.n))return "Der Nullvektor bestimmt keine Richtung.";
    return multiple(E.n,v)!==null||(direction??"Prüfe die Skalarprodukte mit beiden Spannvektoren.");
  }});
}
