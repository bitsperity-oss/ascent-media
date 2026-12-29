import {options,previous} from "../../../src/m06g15/office.js";
import {countReport,twoReports} from "../../../shared/math/models/count-report.js";
import {page,lead,fig,aside,question,lines,answer,table} from "./layout.js";
import {clay,dot,glow,group,ink,leaf,mark,many,path,rect,svg} from "./art.js";

export function benches(){
  const seat=group(0,0,rect(-5,-5,10,10,ink,.34,"none",2.5)+dot(0,0,2.1,leaf,"none",.29));
  const row=rect(1,0,170,15,leaf,.35,"none")+
    many(8,i=>group(16+i*20,7.5,seat));
  return svg(172,94,"Sechs Streifen mit je acht leeren Plätzen. Du entscheidest, welche im Schatten liegen.",
    many(6,i=>group(0,2+15*i,row)));
}
export const festival=twoReports(previous,countReport(9,30));
function share(solution=false){
  return svg(172,42,"Zwei gleich lange Streifen mit je acht Feldern für das Vorjahr und für heute. Jeder ganze Streifen entspricht allen Plätzen des jeweiligen Jahres.",
    many(2,j=>group(37,3+j*21,mark(-5,9,j?"Heute":"Vorjahr",ink,4.2,"end")+
      many(8,i=>rect(16*i,0,16,14,leaf,.33,solution&&i<j+2?glow:"none")+
        (solution&&i<j+2?path("M"+(16*i+3)+" 11l10 -8",clay,.51):"")))));
}
const headings=["Im Vergleich zu früher","Alle Plätze","Im Schatten","Anteil als Bruch"];
const reports=options.filter(p=>[24,32,48].includes(p.all)).map((r,i)=>
  [["Weniger","Gleich viele","Mehr"][i],r.all,r.marked,r.marked+"/"+r.all]);
export const news={
  works:["m06g14","m06g15"],label:"Die Meldung vom Hof",edition:"Hofblatt",
  first:page("sitzplan","6G14 · In der Redaktion","Mehr Platz im Schatten?",
    lead("Letztes Jahr lagen 12 von 48 Plätzen im Schatten. Heute sind es drei von acht. Gibt es jetzt mehr Schattenplätze?")+
    question(1,"Schreibe deine Vermutung auf. Welche Zahl fehlt dir?",lines(1))+
    question(2,"Markiere auf jedem Streifen drei Schattenplätze. Schneide die Streifen aus. Lege drei Pläne mit verschieden vielen Streifen.")+
    table("Vergleiche die Anzahl der Schattenplätze mit dem Vorjahr.",headings,
      reports.map(row=>[row[0],"","",""]),true)+
    question(3,"Was kannst du schon drucken? Was musst du erst nachzählen?",lines(1))+
    fig(benches())),
  second:page("hofnachricht","6G15 · Vor dem Druck","Noch rechtzeitig gezählt",
    lead("Jetzt ist die Nachricht vom Hof da. Es gibt heute insgesamt 40 Plätze. Drei von acht liegen im Schatten.")+
    question(1,"Lege den heutigen Plan. Zähle die Schattenplätze und vergleiche sie mit den 12 vom letzten Jahr. Um wie viel Prozent ist ihre Anzahl gestiegen?",lines(2))+
    question(2,"Jeder Streifen steht für den ganzen Hof in einem Jahr. Zeichne die Schattenanteile ein, früher 12 von 48 und heute drei von acht. Wie viel Prozent sind das jeweils?")+
    fig(share())+
    question(3,"Wie viele Prozentpunkte liegen dazwischen? Um wie viel Prozent ist der Anteil im Vergleich zu früher gestiegen? Formuliere eine kurze, genaue Überschrift.",lines(3))+
    aside("Eine zweite Meldung","Beim Sportfest saßen voriges Jahr 12 von 48 Zuschauern im Schatten. Dieses Jahr waren es 9 von 30.")+
    question(4,"Was ist beim Sportfest gestiegen, was gesunken? Schreibe zwei wahre Sätze, die auf den ersten Blick nicht zusammenpassen.",lines(2))),
  title:"Was mit der Hälfte gemeint ist",
  key:lead("Zuerst die beiden Zeitpunkte auseinanderhalten. Dann für jede Zahl fragen, was jeweils das Ganze ist.")+
    answer(1,"Es fehlt die Zahl aller heutigen Plätze. Aus dem Vorjahr kennt man sowohl die 48 Plätze insgesamt als auch die 12 im Schatten.","Vor der Zählung")+
    table("Drei der möglichen Anordnungen",headings,reports)+
    answer("2–3","Beim Umlegen bleibt der Anteil 3/8 gleich. Schon vier Streifen zeigen, dass dieser Anteil nicht mehr als zwölf Schattenplätze garantieren kann. Eine Nachzählung aller Plätze entscheidet.")+
    answer(1,"Fünf Streifen liefern 15 Schattenplätze. Der Zuwachs beträgt drei. Im Verhältnis zu den früheren zwölf sind das 3/12 = 25 %.","Nach der Zählung")+
    fig(share(true))+
    answer("2–3","Von zwei auf drei Achtel, also von 25 % auf 37,5 %. Der Abstand beträgt 12,5 Prozentpunkte. Ein neues Achtel bei ehemals zwei Achteln bedeutet einen Anstieg des Anteils um 50 %. „Drei zusätzliche Schattenplätze auf dem Hof“ wäre eine mögliche Überschrift.")+
    answer(4,"Beim Fest ist die Zahl der Menschen im Schatten um 25 % gesunken, von zwölf auf neun. Der Anteil ist von 25 % auf 30 % gestiegen. Das sind fünf Prozentpunkte oder ein Fünftel mehr als zuvor. Die zwei Sätze beschreiben verschiedene Größen.")
};
