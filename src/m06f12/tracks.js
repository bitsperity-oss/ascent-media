import {Fraction} from "../../shared/math/core/numbers.js";
import {metres,liftPath} from "../../shared/math/models/lift-path.js";
import {finalValue} from "../../shared/math/tasks/final-value.js";
import {choice} from "../../shared/math/tasks/answer.js";
import {expeditions} from "./expeditions.js";

const sign=cm=>metres(cm,true)+" m";
const len=cm=>metres(Math.abs(cm))+" m";
const direction=d=>d>0?"nach oben":"nach unten";
const input=h=>h<0?"("+metres(h)+" m)":len(h);
const sum=(a,b)=>metres(a)+" m "+(b<0?"− ":"+ ")+len(b)+" = "+sign(a+b);
const subtract=(a,b)=>metres(a)+" m − "+input(b)+" = "+sign(a-b);
function entry(id,label,cm,diagnoses,wrong,unit="m"){
  const factor=unit==="cm"?1:100;
  const answer=new Fraction(cm,factor);
  return finalValue(id,label,answer,{unit,wrong,diagnose(value){
    const same=n=>value.equals(new Fraction(n,factor));
    if(cm&&same(-cm)){
      if(id==="span")return "Die Länge stimmt. Ein zurückgelegter Weg ist positiv, auch wenn die Fahrt abwärts geht.";
      return label==="Höhenänderung"?"Dein Betrag passt. Welche Richtung hat der Pfeil vom Start zum Ziel?":"Der Abstand stimmt. Auf welcher Seite der Null liegt die gesuchte Höhe?";
    }
    if(cm&&value.equals(new Fraction(cm,factor===1?100:1)))return "Die Zahl passt zu einer anderen Einheit. Ein Meter sind 100 Zentimeter.";
    const other=diagnoses.find(([n])=>same(n));
    return other?.[1];
  }});
}
const outside="Deine Zahl beschreibt die ganze Fahrt. Welchen Abschnitt kannst du bis zur Nullmarke verfolgen?";
const opposite="Halte am Ziel an. Zeigt der Pfeil für die Rückfahrt in dieselbe Richtung?";
const position="Du hast eine Höhe angegeben. Diesmal geht es darum, wie weit sich die Lampe bewegt.";
const distance="Eine Weglänge hat keine Richtung. Zähle die Länge jedes Abschnitts positiv.";
const check="Gehe die Fahrt einmal rückwärts. Kommst du am Ausgangspunkt an?";

function stops(q,idea,part,water){
  const {from,to,change,below,distance:d}=q;
  switch(idea){
    case "arrival":{
      const move=direction(change);
      const verb=change>0?"steigt":"sinkt";
      const top=Math.max(from,to);
      return {
        bridge:"Start und Fahrt ergeben die neue Höhe. "+sum(from,change)+".",
        question:"Die Lampe startet bei "+sign(from)+" und "+verb+" ohne Umkehr um "+d+" cm. Wo endet die Fahrt? Wie lang ist der Teil der Strecke unterhalb der Nullmarke?",
        hint:"Markiere den Start. Teile die Fahrt an der Null in zwei Stücke. Eines davon kann die Länge null haben.",
        solution:d+" cm sind "+len(d)+". Von "+sign(from)+" geht es "+move+" bis "+sign(to)+". "+
          (top===0?"Die Lampe kommt genau an der Marke an. Der ganze Weg von "+len(d)+" liegt unter der Marke.":
            "Bis zur Marke sind es "+len(from)+", von dort bis zum Ziel "+len(to)+". Der untere Abschnitt misst "+len(below)+"."),
        fields:[
          entry("place","Höhe am Ende",to,[[change,"Das ist die Änderung. Beginne beim angegebenen Startwert."],[from-change,"Der Pfeil zeigt in die andere Richtung."]],check),
          entry("span","Weg unter der Null",below,[[d,outside],[d-below,"Das ist der Abschnitt oberhalb der Marke."]],distance)
        ]};
    }
    case "departure":{
      return {
        bridge:"Ziehe die Änderung von der Zielhöhe ab. "+subtract(to,change)+".",
        question:"Nach einer Fahrt von "+d+" cm "+direction(change)+" steht die Lampe bei "+sign(to)+". Wie hoch lag der Start? Wie kommst du vom Ziel genau dorthin zurück?",
        hint:"Beginne mit der bekannten letzten Höhe. Drehe nur den Pfeil der Fahrt um.",
        solution:"Vom Ziel "+sign(to)+" aus geht es "+len(d)+" "+direction(-change)+" zurück. Die Lampe startete bei "+sign(from)+". Zur Probe führt der Weg von dort "+len(d)+" "+direction(change)+" wieder zum Ziel.",
        fields:[
          entry("place","Höhe am Anfang",from,[[to+change,"So fährst du vom Ziel aus noch einmal weiter. "+opposite],[to,"Du kennst die Höhe am Ende. Gehe von dort zurück."]],opposite),
          choice("span","Rückfahrt zum Start",{up:len(d)+" hinauf",down:len(d)+" hinunter"},change<0?"up":"down",{compact:true,wrong:opposite})
        ]};
    }
    case "difference":return {
      bridge:"Zielhöhe minus Starthöhe. "+subtract(to,from)+".",
      question:"Die Lampe fährt ohne Umkehr von "+sign(from)+" auf "+sign(to)+". Wie ändert sich ihre Höhe? Gib für eine Abwärtsfahrt eine negative Zahl ein. Welche Strecke legt sie in Zentimetern zurück?",
      hint:"Die Änderung bringt dich vom Start zum Ziel. Wie viele Zentimeter muss die Winde dabei bewegen?",
      solution:"Die Lampe fährt "+direction(change)+". "+(from*to<0?"Die beiden Abschnitte an der Null sind "+len(from)+" und "+len(to)+" lang.":"Beide Höhen liegen auf derselben Seite der Null. Der Abstand ergibt sich aus der Differenz ihrer Abstände zur Null.")+" Die Höhenänderung ist "+sign(change)+". Der Weg misst "+len(d)+", also "+d+" cm.",
      fields:[
        entry("place","Höhenänderung",change,[[to,position],[from,position]],check),
        entry("span","Weg der Lampe",d,[[change,distance],[Math.abs(to),"Das ist der Abstand zum Nullpunkt. Wo liegt der Start?"]],distance,"cm")
      ]};
    case "fraction":{
      const share=new Fraction(...part),r=q.after(share);
      if(r.height.d!==1n)throw RangeError("Für dieses Blatt nur ganze Zentimeter wählen.");
      const h=Number(r.height.n),s=Number(r.walked.n);
      return {
        share,stop:h,travel:s,water,
        bridge:share+" · "+len(d)+" = "+len(s)+". Dann gilt "+sum(from,h-from)+"."+
          (water?" Die Nullmarke liegt 3 m über dem Wasser. "+sum(300,h)+" über dem See.":""),
        question:"Die Lampe fährt direkt von "+sign(from)+" auf "+sign(to)+". Nach "+share+" des Weges macht eine Kamera ein Foto. Welche Strecke ist die Lampe bis dahin gefahren? Welche Höhe zeigt das Foto?"+(water?" Die Nullmarke liegt 3 m über dem See. Wie hoch hängt die Lampe auf dem Foto über dem Wasser?":""),
        hint:"Die beiden Höhen sind die Enden der Strecke. Teile den Abstand zwischen ihnen in "+share.d+" gleich lange Abschnitte.",
        solution:"Die ganze Fahrt misst "+len(d)+". Ein Abschnitt ist "+len(d/Number(share.d))+" lang. Bis zum Foto fährt die Lampe "+len(s)+" "+direction(change)+". Vom Start bei "+sign(from)+" aus erreicht sie "+(h?"die Höhe "+sign(h):"genau die Nullmarke")+".",
        fields:[
          entry("span","Weg bis zum Foto",s,[[d,"Das ist die ganze Fahrt. Welcher Anteil davon zählt bis zum Foto?"],[h,position]],"Bestimme zuerst die ganze Weglänge."),
          entry("place","Höhe auf dem Foto",h,[[s,"Das ist die gefahrene Strecke. Wo hat sie begonnen?"],[to,"Das ist erst die Höhe am Ende."]],check),
          ...(water?[entry("clear","Höhe über dem Wasser",300+h,
            [[h,"Das ist die Höhe zur Nullmarke. Das Wasser liegt noch 3 m tiefer."],[300+to,"Zu diesem Zeitpunkt ist die Lampe schon am Ziel."]],
            "Beginne an der Wasseroberfläche und gehe zuerst zur Marke.")]:[])
        ]};
    }
    case "return":{
      const [a,b]=q.legs.map(l=>Math.abs(l.ds));
      const mid=q.legs[0].v;
      return {
        bridge:"Mit Richtung gilt "+sum(mid-from,to-mid)+". Für den Weg zählt "+len(a)+" + "+len(b)+" = "+len(d)+".",
        question:"Die Lampe fährt von "+sign(from)+" auf "+sign(mid)+". Dort wechselt sie die Richtung und hält bei "+sign(to)+". Wie groß ist die Höhenänderung vom Start zum Ende mit Vorzeichen? Wie weit ist sie insgesamt gefahren?",
        hint:"Vergleiche zuerst nur Start und Ende. Verfolge für die Strecke beide Wege bis zum Richtungswechsel und danach.",
        solution:"Auf dem ersten Abschnitt fährt die Lampe "+len(a)+" "+direction(mid-from)+", dann "+len(b)+" "+direction(to-mid)+". Der ganze Weg ist "+len(d)+" lang. "+(change?"Am Ende steht sie "+len(change)+(change>0?" höher":" tiefer")+" als am Anfang. Die Änderung beträgt "+sign(change)+".":"Am Ende ist sie wieder auf der Ausgangshöhe. Die Änderung ist 0 m."),
        fields:[
          entry("place","Höhenänderung",change,[[d,"Das ist die Weglänge. Zähle für die Änderung eine Richtung negativ."],[to,position]],"Wie unterscheiden sich die erste und die letzte Höhe?"),
          entry("span","Gesamter Weg",d,[[Math.abs(change),"Das ist der Abstand von Start und Ende. Über welche Höhe ging der Umweg?"],[a,"Die Rückfahrt gehört auch dazu."]],distance)
        ]};
    }
  }
}

export function winchSheets(){
  return expeditions.map(({items,...sheet},i)=>({...sheet,steps:items.map(([idea,title,tracks,part])=>{
    const route=liftPath(tracks);
    return {idea,title,route,...stops(route,idea,part,i===2)};
  })}));
}
