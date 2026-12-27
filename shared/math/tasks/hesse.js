import { readPlane } from "./plane-equation.js";
import { multiple,squared } from "../models/triple.js";
import { rationalLength } from "../models/rational-length.js";

// For planes admitting rational unit normals. Equivalence of the zero
// sets is necessary but does not check the scale of a distance formula.
export function hesseEquation(id,label,E,{oriented=false,...options}={}){
  if(!rationalLength(E.n))
    throw RangeError("Für dieses Eingabefeld eine rationale Einheitsnormale wählen");
  return {type:"plane",id,label,placeholder:"ax + by + cz = d",...options,check(text){
    const F=readPlane(text),k=multiple(E.n,F.n);
    if(k===null)return "Prüfe die Richtung der drei Koeffizienten. Teile alle durch dieselbe Länge.";
    if(!E.d.mul(k).equals(F.d))return "Die Richtung passt. Der feste Wert muss im selben Verhältnis geändert werden.";
    if(!squared(F.n).equals(1))return "Die Ebene stimmt. Ihre Normale muss hier zusätzlich die Länge eins haben.";
    if(oriented&&k.n<0n)return "Die Orientierung ist umgekehrt. Behalte die Richtung der vorgegebenen Normalen bei.";
    return true;
  }};
}
