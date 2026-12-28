import {decimalStaff} from "../../shared/math/models/decimal-staff.js";
import {readFraction} from "../../shared/math/tasks/written-fraction.js";
import {tenPairs} from "../../shared/math/models/ten-pairs.js";
import {factors} from "../../shared/math/models/groups.js";
import {around} from "../../shared/math/scenes/decimal-pairs.js";
import {whole} from "../../shared/math/tasks/natural.js";
import {number} from "../../shared/math/tasks/answer.js";

export const sample=tenPairs(15,24),fine=tenPairs(3,125);
export const selection=[2,3,7,9,10,15,20,24].map(n=>tenPairs(n,30));
export const keep=selection.filter(q=>q.finite).map(q=>String(q.n));
export const factorsOfSample=[sample.n,sample.d].flatMap((n,j)=>{
  const pieces=factors(n);
  return pieces.map((value,i)=>({
    id:(j?"N":"Z")+(i+1),value,side:j,point:[around(450,i,pieces.length,119),j?257:112],
    name:(j?"Nenner":"Zähler")+" · Faktor "+value,size:99
  }));
});

export function cancel({pins=[]}){
  if(pins.length!==2)return "Markiere genau zwei Faktoren. Wähle einen im Zähler und einen im Nenner.";
  const [a,b]=pins.map(k=>factorsOfSample.find(c=>c.id===k));
  if(!a||!b||a.side===b.side)return "Teile oben und unten. Bisher liegen beide gewählten Faktoren auf derselben Seite des Bruchstrichs.";
  if(a.value!==b.value)return "Der Bruch soll gleich viel wert bleiben. Wähle oben und unten dieselbe Primzahl.";
}
export function identify({pins=[]}){
  if(!pins.length)return "Wähle die passenden Kerben im Bild aus.";
  if(new Set(pins).size!==pins.length)return "Jede Kerbe zählt nur einmal.";
  const extra=pins.find(k=>!keep.includes(k));
  if(extra)return "Bei "+extra+"/30 bleibt nach dem Kürzen ein störender Faktor im Nenner. Welcher?";
  if(keep.some(k=>!pins.includes(k)))return "Deine Kerben passen. Suche unter den übrigen Karten noch nach Zählern, die den Faktor drei herauskürzen.";
}

// An 18-part staff has an extra copy of the troublesome prime.
// The mark itself, not just a list of example answers, is the witness.
export function falseThird(k){
  const n=whole(k,1,17);
  if(!n||n%3!==0)return;
  return tenPairs(n,18);
}
export const refute=number("n","Dein Zähler für das Gegenbeispiel",6,{keypad:"numeric",check(raw){
  const mark=falseThird(raw);
  if(!mark)return "Nimm ein ganzzahliges Vielfaches von drei, größer als 0 und kleiner als 18.";
  if(mark.finite)return "Bei dieser Kerbe verschwinden beide Dreien. Suche gerade eine, bei der eine Drei übrig bleibt.";
  return true;
}});
export const reduced=number("reduced","Dein Gegenbeispiel vollständig gekürzt","1/3",{
  placeholder:"Zähler/Nenner",check(raw,{n}){
    const value=readFraction(raw),q=falseThird(n);
    if(!value)return "Schreibe einen Bruch mit einem Schrägstrich, etwa 1/5.";
    if(!q||q.finite)return "Gib zuerst ein passendes Gegenbeispiel an.";
    if(!q.q.equals(value.value))return "Teile Zähler und Nenner deiner Kerbe durch dieselbe Zahl.";
    if(q.q.d!==value.d)return "Der Bruch stimmt. Kürze noch einmal.";
    return true;
  }
});
export function ruler(raw){
  const n=whole(raw,6,50);
  return n?decimalStaff(n):undefined;
}
const wanted=3;
export const divide=number("d","Anzahl der gleich langen Abschnitte",28,{keypad:"numeric",check(raw){
  const scale=ruler(raw);
  if(!scale)return "Wähle mindestens 6 und höchstens 50 ganze Abschnitte.";
  if(scale.count===wanted)return true;
  if(scale.count===0)return "Mit deiner Teilung trifft kein innerer Strich eine Dezimalmarke. Welche Faktoren könnten nach dem Kürzen bleiben?";
  if(scale.count===scale.divisions-1)return "Damit trifft jeder innere Strich. Baue einen weiteren Primfaktor ein, der erst gekürzt werden muss.";
  return (scale.count===1?"Damit passt nur eine Kerbe":"Damit passen "+scale.count+" Kerben")+". Gesucht sind genau drei.";
}});
export const first=number("first","Nummer der ersten passenden Kerbe nach null",7,{keypad:"numeric",check(raw,{d}){
  const scale=ruler(d);
  if(scale?.count!==wanted)return "Prüfe zuerst deine Teilung. Wir brauchen drei passende Kerben.";
  const n=whole(raw,1,scale.divisions-1);
  if(!n)return "Zähle die inneren Kerben von links ab eins. Beide Enden bleiben frei.";
  if(n===scale.step)return true;
  return scale.fits(n)?"Diese Kerbe passt, aber weiter links liegt noch eine.":"Welchen Faktor musst du vollständig aus dem Nenner entfernen?";
}});
