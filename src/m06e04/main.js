import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { writtenFraction } from "../../shared/math/tasks/written-fraction.js";
import { readDecimal,writtenDecimal } from "../../shared/math/tasks/written-decimal.js";
import { working } from "../../shared/math/scenes/working.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { decimalDivision } from "../../shared/math/models/decimal-division.js";
import { writtenDecimals } from "../../shared/math/view/written-decimals.js";
import { frac } from "../../shared/math/view/notation.js";
import { fractionWindow } from "../../shared/math/models/fraction-window.js";
import { Fraction as Q } from "../../shared/math/core/numbers.js";
import { dot,line,label,box } from "../../shared/math/view/draw.js";
import { placeText } from "../../shared/math/models/decimal-lens.js";

const division=decimalDivision(1,6);
const where=fractionWindow(new Q(7,10),new Q(71,100));
const correct=record=>{
  const raw=readDecimal(record.values?.gap);
  return raw?.places===3&&where.inside(raw.value)?raw.value:null;
};
const repeat=reveal({duration:5.7,paper:"linen",
  alt:"Ein Sechstel als Division von eins durch sechs. Welche Ziffer wiederholt sich?",
  explain:"Von zehn Zehnteln bleiben vier. Vierzig Hundertstel ergeben sechs pro Anteil, wieder bleiben vier. Nur die Sechs wiederholt sich.",
  paint({ctx,p,m,model}){
    const t=model.show?m.t:0;
    const rows=[0,1,2].map(i=>({down:m.arrive(.2+i*1.25,.36),take:m.arrive(.6+i*1.25,.24),leave:m.arrive(.9+i*1.25,.3)}));
    writtenDecimals(ctx,p,division,{whole:t>0?1:0,zeros:t>0?3:0,rows,bar:m.range(3.9,4.2),
      note:t>=4.2?"Periode 6":"Was wiederholt sich?"});
  }});
const gap=reveal({duration:3.3,requireAnswer:true,height:296,
  alt:"Ein vergrößerter Abschnitt von 0,70 bis 0,71. Beide Ränder sind offen.",
  explain:r=>correct(r)?"Deine Zahl "+placeText(correct(r).mul(1000).number(),3)+" liegt echt zwischen 0,700 und 0,710.":"Ein Beispiel ist die Mitte 0,705.",
  paint({ctx,p,m,model}){
    const y=135,x=80,w=600;
    label(ctx,"Zwischen zwei Hundertsteln",380,36,{size:35,color:p.ink});
    line(ctx,[[x,y],[x+w,y]],p.ink,4);
    for(const [u,value] of [[x,"0,70"],[x+w,"0,71"]]){
      dot(ctx,u,y,12,p.paper,p.ink,4);
      label(ctx,value,u,y+55,{size:34,color:p.ink});
    }
    if(!model.show)return;
    const value=correct(model)??where.midpoint;
    const u=x+w*where.position(value).number();
    for(let i=1;i<10;i++){
      const v=x+i*w/10;
      if(m.stagger(i,.12,.08,.23)>.35)line(ctx,[[v,y-17],[v,y+17]],p.other,3.8);
    }
    if(m.t>1.5){
      dot(ctx,u,y,13,p.mark,p.ink,3);
      box(ctx,u-64,y-76,128,47,p.soft,9);
      label(ctx,placeText(value.mul(1000).number(),3),u,y-51,{size:33,color:p.ink});
      label(ctx,"ein Schritt = 0,001",380,245,{size:32,color:p.ink});
    }
  }});
exercise({decoration:false,steps:[
  {title:"In beide Richtungen",tag:"Wechsel",
    question:"Schreibe 7/20 als Dezimalzahl und 0,06 als vollständig gekürzten Bruch. Welche Stelle zählt die Sechs?",
    widget:reveal(working([
      [[frac(7,20),"=","?"],"Dezimalzahl"],
      [[frac(7,20),"=",frac(35,100),"=","0,35"],"mit 5 erweitern"],
      [["0,06","=",frac(6,100),"=",frac(3,50)],"durch 2 kürzen"]
    ],{alt:"Sieben Zwanzigstel in Kommaschreibweise gesucht.",explain:"Sieben Zwanzigstel ergeben fünfunddreißig Hundertstel. Die Sechs ist die zweite Nachkommastelle."})),
    fields:[writtenDecimal("asDecimal","7/20 als Dezimalzahl","0,35",
      {wrong:"Wie viele Hundertstel sind ein Zwanzigstel? Erweitere den Bruch auf Hundertstel."}),
      writtenFraction("asFraction","0,06 als Bruch",3,50,{simplest:true,wrong:"Die Sechs steht an der zweiten Stelle nach dem Komma. Sie zählt Hundertstel."})],
    hint:"20 · 5 = 100. In der anderen Richtung machst du aus der zweiten Nachkommastelle Hundertstel.",
    solution:"7/20 = 35/100 = 0,35. Die Sechs in 0,06 zählt Hundertstel, also 6/100. Beide Zahlen durch 2 teilen ergibt 3/50."},
  {title:"Wo beginnt die Wiederholung?",tag:"Periode",
    question:"Rechne 1 : 6 mindestens drei Stellen weit. Was steht an der ersten Nachkommastelle? Welcher kürzeste Ziffernblock wiederholt sich ohne Ende und warum?",
    widget:repeat,fields:[
      number("digit","Zehntelziffer",1,{wrong:"Wie oft passt sechs in zehn? Der Rest geht in die nächste Stelle."}),
      choice("recur","Periode",{both:"16",one:"1",six:"6"},"six",{wrong:"Prüfe auch die dritte Stelle. Ist sie wieder eine Eins?"}),
      choice("why","Woran ist die Periode sicher zu erkennen?",{
        same:"Es genügt, wenn zwei gleiche Ziffern nebeneinanderstehen.",
        rest:"Nach dem ersten Schritt kommt beim Weiterteilen immer wieder der Rest 4.",
        end:"Nach einer Sechs darf man aufhören, auch wenn ein Rest bleibt."},"rest",
        {wrong:"Auch in 0,661 stehen zwei Sechsen. Entscheidend ist, ob die nächste Division aus demselben Rest startet."})],
    hint:"10 = 1 · 6 + 4. Hänge an die 4 eine Null an. Welche Zahl bleibt beim Teilen von 40 durch 6 übrig?",
    solution:"Zuerst ergibt sich 1 mit Rest 4. Dann kommt 40 : 6 = 6 Rest 4. Von da an wiederholt sich derselbe Schritt. 1/6 = 0,1666… Die Eins liegt vor der Periode. Nur die Sechs bekommt den Strich."},
  {title:"Gleich viele Stellen",tag:"Ordnen",
    question:"Welche der Zahlen 0,7 sowie 0,68 und 0,705 liegt zwischen den beiden anderen? Schreibe die mittlere mit genau drei Nachkommastellen.",
    widget:reveal(working([
      [["0,7","   ","0,68","   ","0,705"],"vergleichen"],
      [["0,680","<","0,700","<","0,705"],"Tausendstel"]
    ],{height:250,alt:"Drei Zahlen mit unterschiedlich vielen Nachkommastellen.",explain:"In Tausendsteln sind es 680, 700 und 705."})),
    fields:[choice("middle","Mittlere Zahl",{a:"0,68",b:"0,7",c:"0,705"},"b",{wrong:"Vergleiche die Stellen von links nach rechts. Lies die Nachkommastellen nicht als ganze Zahl."}),
      writtenDecimal("zeros","Mit drei Nachkommastellen","0,700",{places:3,wrong:"Hänge rechts Nullen an. Keine Ziffer darf dabei ihren Stellenwert wechseln."})],
    hint:"Nimm für alle drei Zahlen Tausendstel als Einheit. Welche Anzahl liegt dazwischen?",
    solution:"0,68 = 0,680 und 0,7 = 0,700. Es gilt 680 < 700 < 705. Deshalb liegt 0,7 dazwischen."},
  {title:"Deine eigene Marke",tag:"Dazwischen",
    question:"Finde eine Dezimalzahl mit genau drei Nachkommastellen, die größer als 0,7 und kleiner als 0,71 ist. Beide Randpunkte bleiben frei.",
    widget:gap,fields:[writtenDecimal("gap","Deine Zahl","0,705",{places:3,interval:where,
      wrong:"Vergleiche mit 0,700 und 0,710. Weder der linke noch der rechte Rand zählt."})],
    hint:"Wie viele Tausendstel umfasst ein Hundertstel? Starte am linken Rand und gehe einen feinen Schritt nach rechts.",
    solution:"Zum Beispiel 0,701. Alle neun Marken von 0,701 bis 0,709 in Schritten von 0,001 liegen dazwischen. Die Grenzen sind keine Lösungen."}
],ending:"Die Stellen rechts vom Komma beschreiben immer feinere Teile derselben Einheit. Mit jeder neuen Stelle lässt sich eine Lücke noch feiner einteilen."});
