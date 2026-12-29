import {stackTest} from "../../shared/math/models/stack-test.js";
import {ten} from "../../shared/math/models/decades.js";
import {paperStack} from "../../shared/math/models/paper-stack.js";
import {number} from "../../shared/math/tasks/answer.js";
import {polynomial} from "../../shared/math/core/expression.js";

export const test=stackTest(ten(-5).mul(8),ten(-4));
export const windowOfMean=paperStack(100,10).averageBand();
export const runs=Array.from({length:12},(_,i)=>test.trial(i+1));
export const first=runs.find(r=>r.different);
export const allowed=runs.filter(r=>r.groups>first.groups&&r.gap.equals(1));

export function minimum({bundles=1}){
  const r=runs[bundles-1];
  if(!r)return "Wähle die Zahl der Bündel am Messgerät.";
  if(!r.different)return "Hier steigt die dünnere Sorte noch auf dieselbe Anzeige wie die dickere. Probiere einen größeren Stapel.";
  if(r!==first)return "Das Gerät zeigt einen Unterschied. Geht es auch schon mit weniger Papier?";
}
export function other({bundles=4}){
  const r=runs[bundles-1];
  if(!r||r.groups<=first.groups)return "Wähle mehr Blätter als beim ersten erfolgreichen Versuch.";
  if(!r.gap.equals(1))return "Die beiden Anzeigen liegen weiter als einen Millimeter auseinander. Nimm für jeden Stapel weniger Papier.";
}
export function current(model,again=false){
  const n=model.positions?.bundles??model.values?.bundles??(again?4:1);
  const fallback=again?allowed[0]:first;
  const r=runs[n-1];
  if(!r||(model.done||model.show)&&(again?!allowed.includes(r):r!==first))return fallback;
  return r;
}
export function prediction(side,exact=false){
  const id=side==="left"?"thin":"thick";
  const label=(side==="left"?"A":"B")+(exact?" · genaue Höhe in mm":" · Anzeige in mm");
  const key=exact?"mm":"shown";
  return number(id+(exact?"Exact":""),label,String(allowed[0][side][key]),{
    keypad:exact?"decimal":"numeric",
    check(raw,{bundles=4}){
      const r=runs[bundles-1];
      if(!allowed.includes(r))return "Prüfe zuerst die Anzahl der Bündel.";
      const q=polynomial(raw)[0];
      if(q.equals(r[side][key]))return true;
      if(exact&&q.equals(r[side].shown))return "Das ist die Anzeige. Gesucht ist die genaue Höhe vor dem Runden.";
      if(!exact&&q.equals(r[side].mm))return "Die genaue Höhe stimmt. Das Gerät gibt nur ganze Millimeter aus.";
      if(q.equals(r[side][key].div(1000)))return "Du hast die Höhe in Metern berechnet. Trage sie in Millimetern ein.";
      return "Multipliziere die Dicke eines Blatts mit der Blattzahl. Jedes Bündel enthält zehn Blätter.";
    }
  });
}
