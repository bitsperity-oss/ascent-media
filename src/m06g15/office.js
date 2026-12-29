import {number} from "../../shared/math/tasks/answer.js";
import {whole} from "../../shared/math/tasks/natural.js";
import {polynomial} from "../../shared/math/core/expression.js";
import {countReport,twoReports,reportsFor} from "../../shared/math/models/count-report.js";
import {ledger} from "../../shared/math/models/balance.js";
import {difference} from "../../shared/math/models/percent.js";

export const previous=countReport(12,48);
export const changed=twoReports(previous,countReport(15,40));
export const options=reportsFor(changed.after.ratio,16,64);
export const accepted=options.filter(p=>p.marked<=previous.marked);
export const spots=Array.from({length:8},(_,i)=>({
  id:String(i+1),name:"Schattenplatz setzen oder entfernen",
  point:[179+i%4*134,132+126*Math.floor(i/4)],size:114
}));
export function checkStamp({pins=[]}){
  if(pins.length!==3||new Set(pins).size!==3||!pins.every(id=>spots.some(p=>p.id===id)))
    return "Markiere in der Schablone drei verschiedene Plätze mit einem Blatt. Die Position ist frei.";
}
function seating(raw){
  const n=whole(raw,16,64);
  return options.find(p=>p.all===n);
}
export function places(record){
  const q=seating(record.values.seats);
  return (record.done||record.show)&&!accepted.includes(q)?accepted[1]:q;
}
export const seats=number("seats","Deine Gesamtzahl der Plätze",24,{keypad:"numeric",check(raw){
  const q=seating(raw);
  if(!q)return "Die Gesamtzahl soll 16 bis 64 betragen und sich auf ganze Achterreihen verteilen lassen.";
  if(q.marked>previous.marked)return "Dein Plan hat mehr als zwölf Schattenplätze. Nimm eine oder mehrere ganze Reihen weg.";
  return true;
}});
export const shaded=number("shade","Davon im Schatten",9,{keypad:"numeric",check(raw,{seats}){
  const q=seating(seats);
  if(!accepted.includes(q))return "Prüfe zuerst deine Gesamtzahl.";
  return whole(raw)===q.marked||"Drei von acht. Teile deine Gesamtzahl durch acht und nimm diese Anzahl dreimal.";
}});

const oneYear=(initial,rate)=>ledger({initial,rate,periods:1})[0];
export const low=oneYear(400,2),high=oneYear(400,3),change=difference(2,3);
export const savings=Array.from({length:9},(_,i)=>oneYear((i+2)*50,3));
export const counterexamples=savings.filter(s=>s.interest.sub(low.interest).n<0n);
function proposal(raw){
  const n=whole(raw,100,500);
  return savings.find(row=>row.start.equals(n??0));
}
export function saved(record){
  const q=proposal(record.values.money);
  return (record.done||record.show)&&!counterexamples.includes(q)?counterexamples[3]:q;
}
export const initial=number("money","Dein Anfangsbetrag in Euro",250,{keypad:"numeric",check(raw){
  const row=proposal(raw);
  if(!row)return "Wähle einen Betrag zwischen 100 und 500 Euro in Schritten zu 50 Euro.";
  return counterexamples.includes(row)||"Damit ergeben 3 % mindestens acht Euro. Prüfe einen kleineren Anfangsbetrag.";
}});
export function own(final=false){
  return number(final?"balance":"earned",final?"Nach einem Jahr in Euro":"Jahreszinsen in Euro",
    final?"257,50":"7,50",{keypad:"decimal",check(raw,{money}){
      const row=proposal(money);
      if(!counterexamples.includes(row))return "Finde zuerst einen Betrag, bei dem die Zinsen kleiner als acht Euro bleiben.";
      const q=polynomial(raw)[0];
      if(q.equals(final?row.value:row.interest))return true;
      if(q.equals(final?row.interest:row.value))return final?
        "Das sind nur die Zinsen. Das Geld vom Anfang liegt auch noch da.":
        "Das ist der Endbetrag. Gesucht ist nur der Zuwachs.";
      return final?"Addiere die Zinsen zum Anfangsbetrag.":"Teile deinen Anfangsbetrag durch 100. Nimm das Ergebnis dreimal.";
    }});
}
