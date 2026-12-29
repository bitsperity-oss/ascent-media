import {runs,windowOfMean} from "../../../src/m06f14/order.js";
import {decimal} from "../../../shared/math/view/plot.js";
import {page,lead,fig,aside,question,lines,answer,table,scale} from "./layout.js";
import {clay,glow,group,ink,leaf,mark,many,mist,rect,seg,svg} from "./art.js";

const comma=n=>decimal(n.number());
const larger=20;
export const stripLength=part=>larger*part.mm.number();
const strip=(w,s,y=0)=>rect(0,y,w,13,ink,.31,glow)+mark(w/2,y+8,s,clay,4.1);
export function pileRail(){
  const marks=many(71,j=>{
    const d=j%10===0?0:j%5===0?1:2;
    return seg(16+2*j,16,16+2*j,[7,10,13][d],d===1?clay:ink,d===0?.48:.29)+
      (d===0?mark(16+2*j,5,j/10,ink,4):"");
  });
  const a=stripLength(runs[2].left),b=stripLength(runs[2].right);
  return svg(172,59,"Eine vergrößerte Skala von 0 bis 7 Millimetern in Zehntelschritten. Zwei gleich lange Ausschneidestreifen für je dreißig Blätter A. Ein weiterer für dreißig Blätter B.",
    marks+mark(167,5,"mm",ink,3.8)+seg(16,16,156,16,leaf,.48)+
    seg(16,16,16,30,leaf,.38)+seg(16,30,156,30,mist,.3,"2 1")+
    group(3,41,strip(a,"30 Blatt A"))+group(7+a,41,strip(a,"30 Blatt A"))+group(11+2*a,41,strip(b,"30 Blatt B")));
}
export function lineOfTape(){
  return svg(172,17,"Eine Strecke vom einen Querstrich zum anderen. Prüfe mit dem Lineal, welcher Bruchteil eines Meters es ist.",
    rect(23.5,2,125,13,mist,.29,"#f8f6ea")+
    seg(23.5,2,23.5,15,leaf,.58)+seg(148.5,2,148.5,15,leaf,.58)+seg(23.5,8.5,148.5,8.5,ink,.32));
}
function window(){
  const u=n=>14+72*(n-9);
  return svg(172,24,"Skala von neun bis elf Millimeter in Zehnteln. Markiere alle Höhen, bei denen die Anzeige zehn Millimeter meldet.",
    seg(14,12,158,12,ink,.38)+many(21,j=>seg(u(9+j/10),12,u(9+j/10),j%5===0?3:8,leaf,.39))+
    many(5,j=>mark(14+36*j,20,decimal(9+j/2),ink,4.3))+mark(165,6,"mm",ink,3.7));
}
function row(k){
  const {left,right}=runs[k-1];
  return [String(k*10),comma(left.mm),comma(left.shown),comma(right.mm),comma(right.shown)];
}
const headings=["Blätter je Sorte","A genau","A Anzeige","B genau","B Anzeige"];
export const bindery={
  works:["m06f13","m06f14"],label:"Papier an der Messlatte",edition:"Buchbinderei",
  first:page("stapel","6F13 · Papier am Lineal","Ein Blatt ist zu dünn",
    lead("Wie dick ist ein Blatt? Miss viele auf einmal.")+
    question(1,"Miss den Klebestreifen. Passt er zum Plan mit 2⁻³ m? Zeige die drei Schritte vom Meter bis zum Streifen.",lines(1))+
    fig(lineOfTape())+
    question(2,"Miss zwei gleich große Stapel ab der Unterkante auf ganze Millimeter. Schätze die mittlere Blattdicke. Ein Blatt hat zwei Seiten.")+
    table("Ohne Papier nimm zweimal 30 Blätter mit je 2 mm Anzeige. Zusammen zeigt das Gerät 5 mm.",
      ["Messung","Blätter","Seiten","Stapel in mm","mm je Blatt"],
      [["Erste Hälfte","","","",""],["Zweite Hälfte","","","",""],["Zusammen","","","",""]],true)+
    question(3,"Zeigt der ganze Stapel immer die Summe der beiden Anzeigen? Warum?",lines(1))+
    question(4,"100 Blätter, Anzeige 10 mm. Ab der halben Marke runden wir auf. Markiere alle möglichen Stapelhöhen. Welche Grenze gehört dazu?",lines(1))+
    fig(window())+scale()),
  second:page("papierlupe","6F14 · Zwei Sorten Papier","Wohin ist der Rest geraten?",
    question(1,"Ein Blatt A misst 0,08 mm, ein Blatt B 0,1 mm. Du bekommst nur Zehnerbündel. Wann unterscheiden sich die Anzeigen erstmals?")+
    table("Runde auf ganze mm, ab der Hälfte auf. Letzte Zeile frei wählen.",headings,
      ["10","20","30","60",""].map(n=>[n,"","","",""]),true)+
    question(2,"Schneide die drei Streifen aus. Sie zeigen die Stapel zwanzigfach vergrößert. Lege jeden einzeln ab null an. Markiere die Anzeigen.")+
    question(3,"Lege beide Streifen A hintereinander ab null. Vergleiche die Anzeige mit der Summe der Einzelanzeigen. Woher kommt der Unterschied?",lines(2))+
    question(4,"Was ändert sich bei einer Anzeige in Zehntelmillimetern?",lines(1))+
    fig(pileRail())),
  title:"Runden vor oder nach dem Addieren?",
  key:lead("Auch wenn alle Blätter genau gleich dick sind, kann die Summe zweier Anzeigen von der dritten Anzeige abweichen.")+
    answer(1,"1 m halbieren ergibt 0,5 m, dann 0,25 m, dann 0,125 m. Das sind 125 mm. Das Minuszeichen im Exponenten bestimmt die Richtung der Schritte.","Papier am Lineal")+
    answer("2–3","Im Beispiel hat jeder halbe Stapel 30 Blätter und 60 Seiten. Für ein Blatt ergeben sich 2/30 mm, etwa 0,067 mm. Zusammen sind es 60 Blätter mit 120 Seiten und 5/60 mm pro Blatt, etwa 0,083 mm. Das sind Schätzungen aus gerundeten Höhen.")+
    answer(4,"Bei 9,5 mm springt die Anzeige auf 10, bei 10,5 mm auf 11. Im Mittel sind es also mindestens "+comma(windowOfMean.lo)+" mm und weniger als "+comma(windowOfMean.hi)+" mm pro Blatt.")+
    table("Zwei Sorten · alle Höhen in mm, letzte Zeile als Beispiel",headings,[1,2,3,6,8].map(row))+
    answer("1–2","Erst bei 30 Blättern sind die Anzeigen verschieden. Ein Streifen A ist im Modell 48 mm lang und stellt 2,4 mm dar. Der Streifen B ist 60 mm lang und steht für 3 mm.")+
    answer("3–4","Zweimal einzeln gerundet sind es 2 + 2 = 4 mm. Dabei gingen zweimal 0,4 mm verloren. Zusammen ergeben 4,8 mm gerundet 5 mm. Mit einer Anzeige in Zehnteln liefern hier beide Wege 4,8 mm.")+
    aside("Bei eigenen Stapeln","Sitzen die Papierkanten bündig? Wird das Papier gleich stark zusammengedrückt? Ist die Null am ersten Strich oder am Rand des Lineals?")
};
