import {decimalStaff} from "../../../shared/math/models/decimal-staff.js";
import {page,lead,fig,question,lines,answer,scale} from "./layout.js";
import {clay,dot,ink,leaf,mark,many,mist,rect,seg,svg} from "./art.js";

export const position=(n,i)=>2+168*i/n;
function band(n,y,title,solved=false){
  const marks=decimalStaff(n);
  const hits=solved?many(marks.count,k=>dot(position(n,marks.mark(k+1).n),y+9,1,clay,clay)):"";
  return rect(.5,y-8,171,20,mist,.25)+mark(2,y-2,title,ink,4.2,"start")+
    seg(2,y,170,y,ink,.44)+many(n+1,i=>{
      const x=position(n,i),strong=i===0||i===n||n===100&&i%10===0;
      return seg(x,y,x,y+(strong?7:n===100?3:5),strong?clay:leaf,strong?.47:.3);
    })+hits;
}
function lens(){
  const x=i=>11+i*15;
  return svg(172,27,"Vergrößerter Abschnitt von 410 bis 420 mm am wirklichen Pegel. Die einzelnen Schritte sind dort einen Millimeter lang.",
    seg(11,14,161,14,ink,.42)+many(11,i=>seg(x(i),14,x(i),i%5===0?3:7,leaf,.39)+mark(x(i),22,i+410,ink,4.2))+
    mark(166.5,6,"mm",clay,4));
}
export function gauges(ns,solution=false){
  const present=solution?" Punkte kennzeichnen die inneren Kerben mit endlicher Dezimaldarstellung.":"";
  return svg(172,23*ns.length,"Gleich lange Streifen. Je ein Meter in "+ns.join(", ")+" gleichen Abschnitten."+present,
    ns.map((n,i)=>band(n,10+23*i,"1 m in "+n+" Abschnitten",solution)).join(""));
}

export const gauge={
  works:["m06e13","m06e14"],label:"Pegel zum Übereinanderlegen",edition:"Pegel",
  first:page("kerben","6E13 · Zwei Kerben am alten Pegel","Trifft die Kerbe den Strich?",
    lead("Zwei Streifen zeigen denselben Meter an der Schleuse. Die alte Latte hat zwölf Abschnitte, die neue hundert.")+
    question(1,"Markiere oben die dritte und die fünfte Kerbe nach dem Anfang. Vermute zuerst, welche davon unten einen Strich trifft. Prüfe mit dem Geodreieck. Welche Striche liegen ganz dicht beieinander?")+
    fig(gauges([12,100]))+
    question(2,"Jetzt hilft die Lupe. Berechne für beide Kerben die Länge in Millimetern am wirklichen Pegel. Lass den Rest als Bruch stehen. Zeichne die fünfte Kerbe unten ein.",lines(1))+
    fig(lens())+
    question(3,"Die Werkstatt will auf den nächsten Millimeter runden. Wie weit liegt die neue Marke dann über oder unter der alten?",lines(1))+
    question(4,"Miss die fünfte Kerbe auf dem Papier ab dem Nullstrich. Warum ist das eine ganze Zahl von Millimetern und am Pegel nicht?",lines(1))+
    scale()),
  second:page("masslatten","6E14 · Werkstatt für Messlatten","Nur drei passende Kerben",
    lead("Ein Treffer bedeutet, dass die Länge in Metern mit endlich vielen Stellen nach dem Komma auskommt.")+
    question(1,"Markiere auf jedem Streifen alle inneren Treffer. Prüfe durch Kürzen. Die Enden zählen nicht.")+
    question(2,"Trenne die Streifen am Rahmen. Lege die ersten beiden am Start aneinander. Wo treffen sich die Kerben? Nenne die Längen in Metern.",lines(1))+
    question(3,"„Jede dritte Kerbe passt.“ Vergleiche die letzten beiden Streifen. Wo stimmt der Satz? Zeige an einem Bruch, warum er nicht immer gilt.",lines(2))+
    question(4,"Finde eine neue Teilung mit genau drei inneren Treffern. Warum gibt es keine weiteren?",lines(2))+
    fig(gauges([12,28,30,18]))),
  title:"Zwei Arten von Genauigkeit",
  key:lead("Was auf dem Papier wie ein Treffer aussieht, kann am echten Pegel danebenliegen. Entscheidend ist, wovon der Bruch einen Teil beschreibt.")+
    answer(1,"3/12 = 1/4 = 25/100. Die dritte Kerbe trifft den 25. Strich. Die fünfte liegt zwischen dem 41. und 42. Strich, näher am 42.","Die Zehnteilung")+
    answer("2–3","Am Pegel liegen die Kerben bei 250 mm und bei 416 ⅔ mm. Im vergrößerten Ausschnitt liegt die zweite zwei Drittel des Weges von 416 bis 417. Die gerundete Marke bei 417 mm liegt ⅓ mm zu hoch.")+
    answer(4,"Auf dem Blatt misst die ganze Strecke 168 mm. Ein Zwölftel sind 14 mm. Die fünfte Kerbe liegt 70 mm vom Anfang entfernt. Die 3 im Nenner von 5/12 kürzt sich mit 168, aber nicht mit 1000.")+
    fig(gauges([12,28],true))+
    answer("1–2","Bei zwölf Abschnitten muss die 3 aus dem Nenner verschwinden, bei 28 die 7. Deshalb passen die Nummern 3, 6 und 9 sowie 7, 14 und 21. Beide Male sind es 0,25 m, 0,5 m und 0,75 m.","Gleiche Lage, verschiedene Nummern")+
    answer(3,"Bei 30 hat jede dritte Kerbe einen Treffer, neun insgesamt. Bei 18 = 2 · 3 · 3 müssen beide Dreien verschwinden. 3/18 = 1/6 scheitert. Nur 9/18 passt.")+
    answer(4,"Zum Beispiel 36 = 4 · 9. Der Zähler muss ein Vielfaches von 9 sein. Im Inneren bleiben 9, 18 und 27. Auch 44 = 4 · 11 passt. Allgemein geht das Vierfache jeder positiven ungeraden Zahl, die kein Vielfaches von 5 ist.")
};
