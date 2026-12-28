import {aquarium} from "../../shared/math/models/aquarium.js";
import {riverStone} from "../../shared/math/models/river-stone.js";
import {immersion,sectionSolid} from "../../shared/math/models/submerged.js";
import {number,choice} from "../../shared/math/tasks/answer.js";
import {polynomial} from "../../shared/math/core/expression.js";

import {verticalPair} from "../../shared/math/models/vertical-pair.js";

export const tank=aquarium(6,5,10),stone=riverStone();
export const smaller=sectionSolid(4,35,[[0,0],[.12,.54],[.38,1],[.67,.88],[.91,.37],[1,0]],1.35);
export const jar=aquarium(7,5,9),cork=sectionSolid(2.75,24,[[0,1],[1,1]]);
export const both=verticalPair(stone,cork,.1);
export const notch=k=>(76-5*k)/10;
export const read=k=>immersion(tank,stone,notch(k),180);
export const start=n=>n*5;
export const space=n=>immersion(tank,stone,.6,start(n));
export function firstStep({hoist=0}){
  if(!read(hoist).covered)return "Oben ragt noch etwas heraus. Lass den Stein tiefer sinken.";
  if(read(hoist-1).covered)return "Der Stein ist vollständig bedeckt. Auch in der Stufe davor ist er schon unter Wasser. Suche die erste passende Stufe.";
}
export function allowance({water=36}){
  const q=space(water);
  if(q.spill>0)return "Mit dieser Füllung läuft Wasser über. Nimm zum Start weniger.";
  const gap=300-q.reading;
  if(gap!==20)return gap<20?"Der Stein passt noch hinein, aber es bleiben weniger als 20 ml frei.":"Über dem Stein bleibt zu viel Platz. Prüfe, wie viel bei 20 ml Abstand zum Rand insgesamt ins Gefäß darf.";
}

export const labels=[
  {label:"Vor dem Eintauchen",short:"Vorher"},
  {label:"Mit dem Stein",short:"Mit Stein"},
  {label:"Nach dem Herausheben",short:"Danach"}
];
export const example=[135,167,135];
const digits=text=>/^\d{1,4}$/.test(text.trim())?Number(text):NaN;
export function inspect(sheet){
  const data=sheet?.own?sheet.rows.map(r=>r.omitted?null:digits(r.text)):example;
  for(let i=0;i<3;i++){
    const v=data[i];
    if(v===null&&i===2)continue;
    if(v===null)return {error:"Für die Differenz brauchen wir beide ersten Messungen. Nimm das Beispiel, falls eine fehlt.",index:i,data};
    if(!Number.isFinite(v)||v<1)return {error:"Trage bei „"+labels[i].short+"“ eine ganze Zahl von 1 bis 9999 ml ein.",index:i,data};
  }
  const [before,during,after]=data;
  if(during<=before)return {error:"Für diesen Versuch brauchen wir einen erkennbaren Anstieg. Prüfe die Reihenfolge und ob die Skala fein genug ist.",index:1,data};
  if(after>before)return {error:"Nach dem Herausheben liest du mehr ab als zu Beginn. Prüfe, ob Wasser dazukam, und wiederhole die Messung.",index:2,data};
  return {data,rise:during-before,verdict:after===null?"open":after===before?"same":"loss",error:""};
}
export function report(sheet){
  const {data:[a,b,c],verdict,error,rise}=inspect(sheet);
  if(error)return error;
  const line=b+" ml − "+a+" ml = "+rise+" ml. ";
  if(verdict==="same")return line+"Der letzte Stand passt zum ersten. Wenn der Stein ganz unter Wasser war und nichts verloren ging, schätzen wir sein Volumen auf "+rise+" cm³.";
  if(verdict==="open")return line+"Ohne die letzte Ablesung fehlt eine Kontrolle. Für die Schätzung von "+rise+" cm³ setzen wir voraus, dass der Stein ganz unter Wasser war und nichts verloren ging.";
  return line+"Am Ende liest du "+(a-c)+" ml weniger ab als am Anfang. Der Anstieg allein reicht jetzt nicht für eine sichere Angabe. Wiederhole den Versuch und beobachte, wann sich der Stand ändert.";
}
export const fields=[
  number("rise","Anstieg der Anzeige",32,{unit:"ml",keypad:"numeric",check(raw,{sheet}){
    const {rise,error}=inspect(sheet);
    if(error)return error;
    if(polynomial(raw)[0].equals(rise))return true;
    return "Ziehe den ersten Wert vom zweiten ab. Die letzte Ablesung dient zur Kontrolle.";
  }}),
  choice("verdict","Wie passt die Kontrolle am Ende zum Anfang?",{
    same:"Beide Werte stimmen im Rahmen der Skala überein.",
    loss:"Der letzte Stand ist niedriger. Ich muss die Ursache prüfen.",
    open:"Die letzte Messung fehlt. Eine Kontrolle ist noch offen."
  },"same",{check(raw,{sheet}){
    const {verdict,error}=inspect(sheet);
    return error||verdict===raw||"Vergleiche den letzten Wert mit dem ersten. Gibt es überhaupt eine dritte Ablesung?";
  }})
];
