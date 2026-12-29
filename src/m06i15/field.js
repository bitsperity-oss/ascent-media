import {number} from "../../shared/math/tasks/answer.js";
import {polynomial} from "../../shared/math/core/expression.js";
import {Fraction as Q} from "../../shared/math/core/numbers.js";
import {shoreSurvey} from "../../shared/math/models/shore-survey.js";

export const original=shoreSurvey([[0,0],[4,4],[8,4],[12,0]]);
export const A=original.insert(6,6),B=original.insert(6,2);
export const note=original.insert(5,5);
export const spots=[2,5,6,7,10].map((s,i)=>({
  id:String(s),name:"Bei Meter "+s+" messen",point:[108+136*i,340],size:112
}));
export function station({pins}){
  if(!Array.isArray(pins)||pins.length!==1||!spots.some(p=>pins[0]===p.id))return;
  const x=Number(pins[0]);
  return {x,a:A.survey.at(x),b:B.survey.at(x)};
}
export function location(values){
  const pair=station(values);
  if(!pair)return "Wähle genau eine Messstelle am Steg. Die fünf Marken stehen unten zur Wahl.";
  if(pair.a.equals(pair.b))return "Hier sagen beide Karten dieselbe Breite voraus. Suche eine Stelle, an der die Linien auseinanderliegen.";
}
export function pin(record){
  const pair=station(record.values);
  return record.show&&location(record.values)?station({pins:["5"]}):pair;
}
export function width(k){
  const other=k==="a"?"b":"a";
  return number(k,"Breite auf Karte "+k.toUpperCase()+" in m",k==="a"?5:3,{
    keypad:"numeric",check(raw,values){
      const pair=station(values),value=polynomial(raw)[0];
      if(!pair||pair.a.equals(pair.b))return "Wähle zuerst einen Punkt, der die Karten unterscheidet.";
      if(value.equals(pair[k]))return true;
      if(value.equals(pair[other]))return "Das ist die Breite auf der anderen Karte.";
      return "Eine Kästchenseite entspricht einem Meter. Zähle vom Steg bis zur richtigen Linie.";
    }
  });
}

export const channel=shoreSurvey([[0,4],[6,4],[10,4]]);
const marks=Array.from({length:13},(_,i)=>new Q(i+2,2));
function reading(raw){
  if(raw==null||!String(raw).trim())return;
  try{
    const n=polynomial(String(raw))[0];
    return marks.find(v=>n.equals(v));
  }catch{return;}
}
export function exchange(p,q){
  const left=channel.insert(3,p),right=left.survey.insert(8,q);
  const piece=left.delta.n<0n?left.delta.mul(-1):left.delta;
  return {p,q,left,right,piece,balanced:piece.n!==0n&&right.survey.area.equals(channel.area)};
}
export const examples=marks.flatMap(p=>marks.map(q=>exchange(p,q))).filter(v=>v.balanced);
function proposal({first,second}){
  const p=reading(first),q=reading(second);
  return p&&q?exchange(p,q):undefined;
}
export function chosen({values,show}){
  const p=reading(values.first),q=reading(values.second);
  const draft=p||q?exchange(p??new Q(4),q??new Q(4)):undefined;
  return show&&!draft?.balanced?examples[2]:draft;
}
const rule="Ganze oder halbe Meter von 1 bis 7 sind erlaubt. Wähle eine andere Breite als 4 m.";
export const first=number("first","Breite bei Meter 3 in m","5",{keypad:"decimal",check(raw){
  const p=reading(raw);
  if(!p||p.equals(4))return rule;
  return examples.some(ex=>ex.p.equals(p))||"So geht es mit den erlaubten Schritten rechts nicht auf. Links entsteht pro Meter Abweichung ein Stück von 3 m², rechts eines von 2 m².";
}});
export const second=number("second","Breite bei Meter 8 in m","2,5",{keypad:"decimal",check(raw,values){
  const q=reading(raw);
  if(!q||q.equals(4))return rule;
  const draft=proposal({...values,second:raw});
  if(!draft||draft.p.equals(4))return "Ändere zuerst die Breite bei Meter 3.";
  if(draft.balanced)return true;
  if(draft.left.delta.mul(draft.right.delta).n>=0n)return "Deine Stücke ändern die Fläche in dieselbe Richtung. Eines muss dazukommen und eines wegfallen.";
  return "Die beiden Stücke sind noch verschieden groß. Links zählt eine Grundseite von sechs Metern, rechts eine von vier.";
}});
export const area=number("piece","Fläche eines der getauschten Stücke in m²","3",{keypad:"decimal",check(raw,values){
  const value=polynomial(raw)[0],draft=proposal(values);
  if(!draft?.balanced)return "Finde erst zwei Breiten, mit denen die Fläche gleich bleibt.";
  if(value.equals(draft.piece))return true;
  if(value.equals(0))return "Insgesamt ändert sich nichts. Wie groß ist das hinzugekommene Stück für sich?";
  return "Nimm für das linke Dreieck 6 m mal den Abstand deiner ersten Breite von 4 m. Halbiere das Ergebnis.";
}});
