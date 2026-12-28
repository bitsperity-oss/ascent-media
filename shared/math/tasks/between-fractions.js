import { number } from "./answer.js";
import { readFraction } from "./written-fraction.js";

export function betweenFractions(id,interval,label="Dein Bruch"){
  return number(id,label,interval.midpoint.toString(),{placeholder:"Zähler/Nenner",check(raw){
    const q=readFraction(raw)?.value;
    if(!q)return "Nutze einen Schrägstrich und einen positiven Nenner, zum Beispiel 2/5.";
    if(interval.inside(q))return true;
    const pos=interval.position(q);
    if(pos.n===0n||pos.n===pos.d)return "Das ist genau ein Randpunkt, nur anders geschrieben oder wiederholt. Beide Ränder bleiben frei.";
    return pos.n<0n?"Der Wert liegt links vom ersten Rand. Er muss größer sein.":"Der Wert liegt rechts vom zweiten Rand. Er muss kleiner sein.";
  }});
}
