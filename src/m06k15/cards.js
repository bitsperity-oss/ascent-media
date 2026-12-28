import {boxSources} from "../../shared/math/models/box-sources.js";
import {polynomial} from "../../shared/math/core/expression.js";
import {number} from "../../shared/math/tasks/answer.js";

import {measurements} from "../../shared/math/scenes/herbarium.js";

export const leaves=boxSources(measurements);
export const times=boxSources([6,8,8,10,10,10,14,18]);
export const values=leaves.summary.sorted;
export const mm=n=>n+" mm";
export const readOrder=ns=>ns.join(" · ")+" mm";
export const checkOrder=({order=[]})=>{
  if(order.length!==values.length)return "Tausche zuerst die Karte mit der kleinsten Zahl ganz nach links.";
  const i=order.findIndex((v,i)=>v!==values[i]);
  if(i>=0)return "Platz "+(i+1)+" noch einmal prüfen. Rechts von "+order[i]+" liegt eine kleinere Zahl.";
};
export const checkInner=({pins=[]})=>{
  if(pins.length!==2)return "Markiere die beiden Karten, die zwischen den je drei äußeren liegen.";
  if(!["D","E"].every(id=>pins.includes(id)))return "Streiche von links und von rechts je drei Karten. Welche beiden bleiben?";
};
export const pairValues=({a,b})=>{
  const whole=text=>{
    try{
      const f=polynomial(String(text))[0];
      if(f.d===1n&&f.n>=0n&&f.n<=99n)return Number(f.n);
    }catch{ /* unfinished input */ }
    return null;
  };
  return [whole(a),whole(b)];
};
// With x <= y below 60 and (x + y)/2 = 58, either 57 and 59 or
// 58 and 58 work. This also covers a repeated reading at the quartile.
export function member(right){
  const id=right?"b":"a";
  return number(id,right?"Siebte Karte":"Sechste Karte",right?59:57,{
    unit:"mm",keypad:"numeric",check(raw,record){
      const f=polynomial(raw)[0];
      if(f.d!==1n)return "Wir schreiben ganze Millimeter auf.";
      if(f.n<52n)return "Die fünfte Karte ist 52. Die nächsten Karten dürfen nicht kleiner sein.";
      if(f.n>=60n)return "Die 68 zählt schon. Bei einer weiteren Länge ab 60 mm wären es mindestens zwei.";
      if(!right){
        if(f.n>58n)return "Wenn schon die kleinere Länge über 58 liegt, wo liegt dann die Mitte?";
        if(f.n<57n)return "Die zweite Karte darf höchstens 59 zeigen. Kann die Mitte der beiden noch 58 sein?";
      }else{
        if(f.n<58n)return "Wenn selbst die größere Länge unter 58 liegt, kann die Mitte keine 58 sein.";
        const [left]=pairValues(record);
        if(left!==null&&left>=57&&left<=58&&left+Number(f.n)!==116)
          return "Die Mitte der beiden Längen soll wieder 58 sein. Ihre Summe muss 116 ergeben.";
      }
      return true;
    }
  });
}
