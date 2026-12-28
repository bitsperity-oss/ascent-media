import {repeatingDigit} from "../../shared/math/models/repeating-digit.js";
import {number} from "../../shared/math/tasks/answer.js";
import {whole} from "../../shared/math/tasks/natural.js";
import {readFraction} from "../../shared/math/tasks/written-fraction.js";

export const four=repeatingDigit(4),six=repeatingDigit(6),seven=repeatingDigit(7);
export const order=repeatingDigit(6,0,"1"),end=repeatingDigit(9);
export const pieces=six.stop(3);

export function plan(raw){
  const d=whole(raw,1,8);
  if(!d)return;
  return repeatingDigit(d,1);
}
export function design({values,show,done}){
  const proposed=plan(values.d);
  if((show||done)&&proposed?.value.d!==3n)return plan(3);
  return proposed;
}
export const digit=number("d","Deine Ziffer unter dem Strich",3,{keypad:"numeric",check(raw){
  const q=plan(raw);
  if(!q)return "Nimm eine ganze Zahl von 1 bis 8. Null und neun ergeben ganze Meter.";
  if(q.value.d===3n)return true;
  return "Mit dieser Ziffer lässt sich der Nenner 9 nicht kürzen. Welchen Teiler müssten Zähler und Nenner gemeinsam haben?";
}});
export const length=number("length","Länge eines Stücks in Metern als vollständig gekürzter Bruch","4/3",{
  placeholder:"Zähler/Nenner",check(raw,{d}){
    const value=readFraction(raw),q=plan(d);
    if(!value)return "Schreibe einen Bruch mit einem Schrägstrich, etwa 5/4.";
    if(q?.value.d!==3n)return "Suche zuerst eine passende Ziffer.";
    if(value.value.equals(q.value.sub(1)))return "Dein Bruch enthält den Anteil nach dem Komma. Der ganze Meter fehlt noch.";
    if(!q.value.equals(value.value))return "Ein ganzer Meter besteht aus neun Neuntelmetern. Wie viele Neuntel kommen dazu?";
    if(q.value.d!==value.d)return "Das ist dieselbe Länge. Kürze noch bis zum Nenner 3.";
    return true;
  }
});
export const total=number("total","Band für alle neun Laternen in Metern",12,{keypad:"numeric",check(raw,{d}){
  const q=plan(d);
  if(q?.value.d!==3n)return "Wähle zuerst deine Ziffer.";
  const n=whole(raw,1,1000);
  if(BigInt(n??0)===q.ninths)return true;
  return n===q.digit?"Du hast nur den Anteil nach dem Komma verteilt. Jede Laterne bekommt auch einen ganzen Meter.":
    "Die Bestellung muss für alle neun Laternen reichen. Prüfe mit neunmal deiner Stücklänge.";
}});
