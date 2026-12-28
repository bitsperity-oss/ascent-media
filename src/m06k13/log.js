import {observations,summarizeTenths} from "../../shared/math/models/measurement-row.js";
import {polynomial} from "../../shared/math/core/expression.js";
import {number} from "../../shared/math/tasks/answer.js";

export const first=[40,0,null,20,80],last=[30,50,null,60,90];
export const example=[10,80,20,null,50].map(n=>({text:n===null?"":String(n/10),omitted:n===null}));
export const labels=Array.from({length:5},(_,i)=>({label:"Tag "+(i+1),short:"T"+(i+1)}));
export const mm=n=>String(+(n/10).toFixed(3)).replace(".",",");
export const series=values=>values.map(mm).join(" · ");
export const selected=data=>data?.own?data.rows:example;
export const readSheet=data=>observations(selected(data)).values;
export function inspect(data){
  const values=readSheet(data);
  const index=values.findIndex(v=>v!==null&&!Number.isFinite(v));
  if(index>=0){
    const why=values[index]===undefined?"Trage eine Messung ein oder wähle „fehlt“.":"Nimm 0 bis 99,9 mm mit höchstens einer Nachkommastelle.";
    return {error:"Tag "+(index+1)+" ist noch offen. "+why,index};
  }
  if(values.filter(v=>v===null).length>1)return {error:"Für diesen Vergleich brauchen wir mindestens vier Messungen. Du kannst auch mit dem Beispiel arbeiten."};
  return {error:"",report:summarizeTenths(selected(data))};
}
export function summary(data){
  const {error,report}=inspect(data);
  if(error)return error;
  const {transfer:{sorted,sum,mean,median},lo,hi,days}=report;
  const n=days.length;
  const work=n===4?"Die beiden mittleren Plätze ergeben ("+mm(lo)+" + "+mm(hi)+") : 2 = "+mm(median)+" mm.":"Auf dem dritten Platz liegt der Median von "+mm(median)+" mm.";
  const end=n===4?" Wie es am fehlenden Tag war, bleibt offen.":" Jeder der fünf Tage zählt einmal.";
  return "Geordnet in mm ergibt sich "+series(sorted)+". "+work+" Für den Mittelwert zählen alle "+n+" Messungen. "+mm(sum)+" mm : "+n+" = "+mm(mean)+" mm."+end;
}
export function entry(id,title){
  const goal=inspect().report.exact[id];
  return number(id,title,goal.number(),{unit:id==="count"?null:"mm",keypad:id==="count"?"numeric":"decimal",
    check(raw,{sheet}){
      const {error,report}=inspect(sheet);
      if(error)return error;
      const x=polynomial(raw)[0];
      const {exact,values,days,measured}=report;
      if(x.equals(exact[id]))return true;
      if(id==="count"){
        if(measured.includes(0)&&x.equals(measured.filter(v=>v>0).length))return "Ein gemessener Nullwert ist auch eine Messung. Nimm ihn dazu.";
        if(x.equals(5)&&days.length===4)return "Bei einem Tag fehlt die Messung. Für wie viele hast du eine Zahl?";
        return "Zähle alle Tage mit einer Zahl, auch gleiche Werte und gemessene Nullen.";
      }
      if(id==="sum")return "Addiere die gemessenen Regenhöhen in mm. Vergleiche jeden einzelnen Summanden mit deiner Liste.";
      if(id==="mean"){
        if(days.length===4&&x.equals(exact.sum.div(5)))return "Du hast die Summe auf fünf Gläser verteilt. Ein Glas für die Lücke würde einen trockenen Tag erfinden.";
        const wet=values.filter(x=>x>0).length;
        if(wet&&wet<days.length&&x.equals(exact.sum.div(wet)))return "So viel fällt im Schnitt an Tagen mit messbarem Regen. Nimm auch die gemessenen Nullen in die Anzahl auf.";
        if(x.equals(exact.median))return "Du hast die Mitte nach dem Ordnen gefunden. Wie hoch stünde das Wasser in jedem Glas, wenn du es gleich verteilst?";
        return "Verteile die Summe auf alle Tage mit einem Messwert. Du kannst auch die Division eingeben.";
      }
      if(x.equals(exact.mean))return "Das ist der Mittelwert. Ordne jetzt die einzelnen Messwerte von klein nach groß.";
      return days.length===4?"Ordne die vier Werte und bilde den Mittelwert nur aus den beiden mittleren.":"Ordne alle fünf Werte von klein nach groß. Welche Zahl steht an dritter Stelle?";
    }});
}
export function witness(low){
  return number(low?"small":"large",low?"Ein dritter Tag für den kleinsten Median":"Ein dritter Tag für den größten Median",low?0:10,{
    unit:"mm",keypad:"decimal",check(raw){
      const value=polynomial(raw)[0];
      if(value.n<0n)return "Eine Regenhöhe kann nicht negativ sein.";
      if(value.n*10n>999n*value.d)return "Die Skala dieses Geräts reicht bis 99,9 mm.";
      if(low?value.n<=5n*value.d:value.n>=6n*value.d)return true;
      return low?"Setze die neue Zahl so ein, dass die 5 auf Platz drei landet.":"Die 6 soll nach dem Sortieren auf Platz drei stehen. Welche Zahl kannst du dahinter legen?";
    }
  });
}
