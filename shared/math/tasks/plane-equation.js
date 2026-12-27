import { affineRow } from "./equation.js";
import { spacePlane } from "../models/space-plane.js";
import { multiple } from "../models/triple.js";
import { tripleField } from "./triple.js";

export function readPlane(text){
  const row=affineRow(text,["x","y","z"]);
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
